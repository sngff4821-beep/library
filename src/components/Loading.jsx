
import { LoaderCircle } from "lucide-react";

export default function Loading() {
    return (
        <div className="loading-screen">
            <LoaderCircle className="loading-icon" size={35} />
            <p>Loading data...</p>
        </div>
    );
}
