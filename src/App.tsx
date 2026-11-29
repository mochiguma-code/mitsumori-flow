import { useEffect, useState } from "react";
import "./App.css";

type Estimate = {
  id: number;
  name: string;
  customer: string;
  person: string;
  deadline: string;
  status: "未着手" | "対応中" | "確認待ち" | "提出済み";
};

const initialEstimates: Estimate[] = [
  {
    id: 1,
    name: "本社ビル空調設備更新工事",
    customer: "株式会社サンプル",
    person: "田中",
    deadline: "2026/11/28",
    status: "対応中",
  },
  {
    id: 2,
    name: "物流倉庫電気設備工事",
    customer: "山田建設株式会社",
    person: "佐藤",
    deadline: "2026/11/29",
    status: "未着手",
  },
  {
    id: 3,
    name: "オフィス照明LED化工事",
    customer: "鈴木工業株式会社",
    person: "高橋",
    deadline: "2026/11/26",
    status: "確認待ち",
  },
  {
    id: 4,
    name: "商業施設給排水設備工事",
    customer: "株式会社ABC",
    person: "田中",
    deadline: "2026/11/25",
    status: "提出済み",
  },
];

const getInitialEstimates = (): Estimate[] => {
  const savedEstimates = localStorage.getItem("estimates");

  if (savedEstimates) {
    return JSON.parse(savedEstimates) as Estimate[];
  }

  return initialEstimates;
};

function App() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const [estimates, setEstimates] = useState<Estimate[]>(getInitialEstimates);

  const [editingId, setEditingId] = useState<number | null>(null);

  const [projectName, setProjectName] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [salesPerson, setSalesPerson] = useState("");
  const [deadline, setDeadline] = useState("");
  const [status, setStatus] = useState<Estimate["status"]>("未着手");

  const [searchText, setSearchText] = useState("");

  const [statusFilter, setStatusFilter] = useState("すべて");

  useEffect(() => {
    localStorage.setItem("estimates", JSON.stringify(estimates));
  }, [estimates]);

  const handleSaveProject = () => {
    const missingFields: string[] = [];

    if (!projectName.trim()) {
      missingFields.push("案件名");
    }

    if (!customerName.trim()) {
      missingFields.push("取引先");
    }

    if (!salesPerson.trim()) {
      missingFields.push("営業担当者");
    }

    if (!deadline.trim()) {
      missingFields.push("提出期限");
    }

    if (missingFields.length > 0) {
      const missingMessage =
        missingFields.length === 1
          ? missingFields[0]
          : missingFields.length === 2
            ? `${missingFields[0]}と${missingFields[1]}`
            : `${missingFields.slice(0, -1).join("、")}と${missingFields[missingFields.length - 1]}`;

      alert(`${missingMessage}が入力されていません。`);
      return;
    }

    const newEstimate: Estimate = {
      id: editingId ?? Date.now(),
      name: projectName,
      customer: customerName,
      person: salesPerson,
      deadline: deadline.replace(/-/g, "/"),
      status: status,
    };

    if (editingId !== null) {
      setEstimates((currentEstimates) =>
        currentEstimates.map((item) =>
          item.id === editingId ? newEstimate : item,
        ),
      );
    } else {
      setEstimates((currentEstimates) => [...currentEstimates, newEstimate]);
    }

    setProjectName("");
    setCustomerName("");
    setSalesPerson("");
    setDeadline("");
    setStatus("未着手");
    setEditingId(null);
    setIsFormOpen(false);

    alert(editingId !== null? "案件を更新しました！" : "案件を登録しました！");
  };

  const handleEditProject = (estimate: Estimate) => {
    setEditingId(estimate.id);

    setProjectName(estimate.name);
    setCustomerName(estimate.customer);
    setSalesPerson(estimate.person);

    setDeadline(
      estimate.deadline === "未設定"
        ? ""
        : estimate.deadline.replace(/\//g, "-"),
    );

    setStatus(estimate.status);

    setIsFormOpen(true);
  };

  const handleDeleteProject = (id: number) => {
    const isConfirmed = window.confirm("この案件を削除しますか？");

    if (!isConfirmed) {
      return;
    }

    setEstimates((currentEstimates) =>
      currentEstimates.filter((item) => item.id !== id),
    );
  };

  const notStarted = estimates.filter(
    (item) => item.status === "未着手",
  ).length;

  const inProgress = estimates.filter(
    (item) => item.status === "対応中",
  ).length;

  const waiting = estimates.filter((item) => item.status === "確認待ち").length;

  const normalizedSearchText = searchText.trim().toLowerCase();

  const filteredEstimates = estimates.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(normalizedSearchText) ||
      item.customer.toLowerCase().includes(normalizedSearchText);

    const matchesStatus =
      statusFilter === "すべて" || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">M</div>
          <span>Mitsumori Flow</span>
        </div>

        <p className="menu-label">MENU</p>

        <nav>
          <a href="#dashboard" className="nav-item active">
            <span>▦</span>
            ダッシュボード
          </a>
          <a href="#estimates" className="nav-item">
            <span>▤</span>
            見積案件一覧
          </a>
        </nav>

        <div className="sidebar-bottom">
          <p>見積業務を、もっとスムーズに。</p>
          <span>Version 1.0.0</span>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <span>業務管理 / 見積管理</span>
          <div className="user-profile">
            <div className="avatar">U</div>
            <span>管理者</span>
          </div>
        </header>

        <section id="dashboard" className="content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">DASHBOARD</p>
              <h1>見積管理</h1>
              <p className="description">
                見積案件の進捗状況を確認・管理できます。
              </p>
            </div>
            <span className="today">2026年11月25日</span>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <p>未着手</p>
              <div className="stat-value">
                {notStarted}
                <span>件</span>
              </div>
              <small>これから対応する案件</small>
            </div>

            <div className="stat-card">
              <p>対応中</p>
              <div className="stat-value blue">
                {inProgress}
                <span>件</span>
              </div>
              <small>現在対応している案件</small>
            </div>

            <div className="stat-card">
              <p>確認待ち</p>
              <div className="stat-value green">
                {waiting}
                <span>件</span>
              </div>
              <small>確認が必要な案件</small>
            </div>
          </div>

          <section id="estimates" className="estimate-section">
            <div className="section-heading">
              <div>
                <h2>見積案件一覧</h2>
              </div>

              <div className="search-box">
                <label htmlFor="estimateSearch">案件名・取引先で検索</label>
                <input
                  id="estimateSearch"
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="案件名または取引先を入力"
                />
              </div>

              <div className="filter-box">
                <label htmlFor="statusFilter">ステータスで絞り込み</label>
                <select
                  id="statusFilter"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="すべて">すべて</option>
                  <option value="未着手">未着手</option>
                  <option value="対応中">対応中</option>
                  <option value="確認待ち">確認待ち</option>
                  <option value="提出済み">提出済み</option>
                </select>
              </div>

              <button
                className="add-button"
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setProjectName("");
                  setCustomerName("");
                  setSalesPerson("");
                  setDeadline("");
                  setStatus("未着手");
                  setIsFormOpen(true);
                }}
              >
                ＋ 新規案件登録
              </button>
            </div>

            {isFormOpen && (
              <div className="form-card">
                <div className="form-heading">
                  <h3>{editingId !== null ? "案件編集" : "新規案件登録"}</h3>
                  <p>新しい見積案件の情報を入力してください。</p>
                </div>

                <div>
                  <label htmlFor="projectName">案件名</label>
                  <input
                    id="projectName"
                    type="text"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    placeholder="例：〇〇ビル空調設備工事"
                  />
                </div>

                <div>
                  <label htmlFor="customerName">取引先</label>
                  <input
                    id="customerName"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="例：株式会社〇〇"
                  />
                </div>

                <div>
                  <label htmlFor="salesPerson">営業担当者</label>
                  <input
                    id="salesPerson"
                    type="text"
                    value={salesPerson}
                    onChange={(e) => setSalesPerson(e.target.value)}
                    placeholder="例：山田 太郎"
                  />
                </div>

                <div>
                  <label htmlFor="deadline">提出期限</label>
                  <input
                    id="deadline"
                    type="date"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="status">ステータス</label>
                  <select
                    id="status"
                    value={status}
                    onChange={(e) =>
                      setStatus(e.target.value as Estimate["status"])
                    }
                  >
                    <option value="未着手">未着手</option>
                    <option value="対応中">対応中</option>
                    <option value="確認待ち">確認待ち</option>
                    <option value="提出済み">提出済み</option>
                  </select>
                </div>

                <div className="form-actions">
                  <button type="button" onClick={handleSaveProject}>
                    {editingId !== null ? "更新する" : "登録する"}
                  </button>

                  <button type="button" onClick={() => setIsFormOpen(false)}>
                    キャンセル
                  </button>
                </div>
              </div>
            )}

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>案件名</th>
                    <th>取引先</th>
                    <th>担当者</th>
                    <th>提出期限</th>
                    <th>ステータス</th>
                    <th>操作</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredEstimates.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="empty-message">
                        該当する案件がありません
                      </td>
                    </tr>
                  ) : (
                    filteredEstimates.map((item) => (
                      <tr key={item.id}>
                        <td className="project-name">{item.name}</td>
                        <td>{item.customer}</td>
                        <td>{item.person}</td>
                        <td>{item.deadline}</td>
                        <td>
                          <span className={`status ${item.status}`}>
                            {item.status}
                          </span>
                        </td>
                        <td>
                          <button
                            type="button"
                            onClick={() => handleEditProject(item)}
                          >
                            編集
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeleteProject(item.id)}
                          >
                            削除
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </section>
      </main>
    </div>
  );
}

export default App;
