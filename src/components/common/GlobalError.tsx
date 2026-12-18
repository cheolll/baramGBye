
import { useError } from "../../contexts/ErrorContext";
import "./GlobalError.css";

const GlobalError = () => {
    const { error, clearError } = useError();

    if (!error) {
        return null;
    }

    return (
        <div className="global-error-overlay">
            <div className="global-error-content">
                <div className="global-error-icon">!</div>

                <h3>요청을 처리하지 못했습니다.</h3>

                <p>{error}</p>

                <button onClick={clearError}>
                    확인
                </button>
            </div>
        </div>
    );
};

export default GlobalError;
