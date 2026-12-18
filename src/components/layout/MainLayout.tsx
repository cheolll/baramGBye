import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import "./MainLayout.css";

const MainLayout = () => {
    const { logout } = useAuth();

    const navItems = [
        {
            to: "/characters",
            icon: "♟",
            label: "내 캐릭터",
        },
        {
            to: "/party",
            icon: "👥",
            label: "파티 관리",
        },
        {
            to: "/ranking",
            icon: "🏆",
            label: "전체 랭킹",
        },
        {
            to: "/party-ranking",
            icon: "⚔",
            label: "파티 랭킹",
        },
    ];

    return (
        <div className="main-layout">
            <aside className="sidebar">
                <div className="sidebar-logo">
                    <div className="logo-icon">
                        <span>B</span>
                    </div>
                    <span>BaramGBYE</span>
                </div>

                <nav className="sidebar-nav">
                    <p className="nav-label">MENU</p>

                    {navItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            className={({ isActive }) =>
                                `nav-link ${isActive ? "active" : ""}`
                            }
                        >
                            <span className="nav-icon">{item.icon}</span>
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="sidebar-bottom">
                    <div className="sidebar-version">
                        BARAMGBYE v1.0
                    </div>

                    <button
                        className="logout-button"
                        onClick={logout}
                    >
                        로그아웃
                    </button>
                </div>
            </aside>

            <div className="main-content">
                <header className="top-header">
                    <div className="header-title">
                        바람의나라: 연 문파 관리
                    </div>

                    <div className="header-status">
                        <span className="status-dot" />
                        접속 중
                    </div>
                </header>

                <main className="page-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default MainLayout;