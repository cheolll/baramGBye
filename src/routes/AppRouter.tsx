import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import LoginPage from "../pages/LoginPage";
import MainLayout from "../components/layout/MainLayout";
import CharacterPage from "../pages/CharacterPage";
import CharacterCreatePage from "../pages/CharacterCreatePage";
import CharacterEditPage from "../pages/CharacterEditPage";
import RankingPage from "../pages/RankingPage";
import PartyRankingPage from "../pages/PartyRankingPage";
import PartyPage from "../pages/PartyPage";




const AppRouter = () => {
    const {userId} = useAuth();

    return (
        <Routes>
            {/* 로그인 페이지 */}
            <Route 
                path="/login"
                element={userId ? <Navigate to="/characters" replace /> : <LoginPage />}
            />

            {/* 로그인 사용자 전용 레이아웃 */}
            <Route element= {userId ? <MainLayout /> : <Navigate to="/login" replace />}>
                <Route path="/" element={<Navigate to="/characters" replace />} />
                <Route path="/characters" element={<CharacterPage/>} />
                <Route path="/characters/new" element={<CharacterCreatePage />} />
                <Route path="/characters/:characterId/edit" element={<CharacterEditPage />} />
                <Route path="/ranking" element={<RankingPage />} />
                <Route path="/party" element={<PartyPage />} />
                <Route path="/party-ranking" element={<PartyRankingPage />} />



            </Route>

            {/* 잘못된 주소 */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )

}

export default AppRouter;
