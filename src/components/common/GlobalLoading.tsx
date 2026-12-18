import { useIsMutating, useIsFetching } from "@tanstack/react-query";
import "./GlobalLoading.css";

const GlobalLoading = () => {
    const isMutating = useIsMutating();

    const isInitialFetching = useIsFetching({
        predicate: (query) =>
            query.meta?.globalLoading === true &&
            query.state.data === undefined,
    });

    if (isMutating === 0 && isInitialFetching === 0) {
        return null;
    }

    return (
        <div className="global-loading-overlay">
            <div className="global-loading-content">
                <div className="global-loading-spinner" />
                <p>요청을 처리하고 있습니다.</p>
                <span>잠시만 기다려 주세요.</span>
            </div>
        </div>
    );
};

export default GlobalLoading;