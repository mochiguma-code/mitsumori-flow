import './App.css'

type Estimate = {
  id: number
  name: string
  customer: string
  person: string
  deadline: string
  status: '未着手' | '対応中' | '確認待ち' | '提出済み'
}

const estimates: Estimate[] = [
  {
    id: 1,
    name: '本社ビル空調設備更新工事',
    customer: '株式会社サンプル',
    person: '田中',
    deadline: '2026/11/28',
    status: '対応中',
  },
  {
    id: 2,
    name: '物流倉庫電気設備工事',
    customer: '山田建設株式会社',
    person: '佐藤',
    deadline: '2026/11/29',
    status: '未着手',
  },
  {
    id: 3,
    name: 'オフィス照明LED化工事',
    customer: '鈴木工業株式会社',
    person: '高橋',
    deadline: '2026/11/26',
    status: '確認待ち',
  },
  {
    id: 4,
    name: '商業施設給排水設備工事',
    customer: '株式会社ABC',
    person: '田中',
    deadline: '2026/11/25',
    status: '提出済み',
  },
]

function App() {
  const total = estimates.length
  const inProgress = estimates.filter(
    (item) => item.status === '対応中',
  ).length
  const completed = estimates.filter(
    (item) => item.status === '提出済み',
  ).length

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
              <p>総案件数</p>
              <div className="stat-value">
                {total}<span>件</span>
              </div>
              <small>登録されている案件</small>
            </div>

            <div className="stat-card">
              <p>対応中</p>
              <div className="stat-value blue">
                {inProgress}<span>件</span>
              </div>
              <small>現在対応している案件</small>
            </div>

            <div className="stat-card">
              <p>提出済み</p>
              <div className="stat-value green">
                {completed}<span>件</span>
              </div>
              <small>提出が完了した案件</small>
            </div>
          </div>

          <section id="estimates" className="estimate-section">
            <div className="section-heading">
              <div>
                <h2>見積案件一覧</h2>
                <p>登録されている見積案件を表示しています。</p>
              </div>
              <button className="add-button" type="button">
                ＋ 新規案件登録
              </button>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>案件名</th>
                    <th>取引先</th>
                    <th>担当者</th>
                    <th>提出期限</th>
                    <th>ステータス</th>
                  </tr>
                </thead>

                <tbody>
                  {estimates.map((item) => (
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
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </section>
      </main>
    </div>
  )
}

export default App
