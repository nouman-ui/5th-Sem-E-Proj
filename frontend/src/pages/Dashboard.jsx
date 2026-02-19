import React, { useState } from "react";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useToast } from "../context/ToastContext";   // ✅ toast

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState("");

  const handleSubmitFeedback = () => {
    if (!feedbackMsg.trim()) {
      showToast("Please write your feedback!", "error");
      return;
    }

    // ✅ Backend hit karna ho to yahan kar sakte
    console.log("Feedback:", feedbackMsg);

    showToast("Feedback submitted ✅", "success");
    setFeedbackMsg("");
    setShowFeedback(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Welcome, {user?.profile?.name || user?.username}
      </h1>

      {/* Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Workouts */}
        <Card title="Workouts">
          <p>View and track your workout sessions.</p>
          <Button className="mt-3" onClick={() => navigate("/workouts")}>
            View Workouts
          </Button>
        </Card>

        {/* Nutrition */}
        <Card title="Nutrition Summary">
          <p>Track calories and daily diet.</p>
          <Button className="mt-3" onClick={() => navigate("/nutrition")}>
            View Nutrition
          </Button>
        </Card>

        {/* Progress */}
        <Card title="Progress">
          <p>Track your fitness journey.</p>
          <Button
            variant="outline"
            className="mt-3 bg-blue-700 text-white"
            onClick={() => navigate("/progress")}
          >
            View Progress
          </Button>
        </Card>


        {/* Goals */}
        <Card title="Your Goals">
          <p>Track + Manage your fitness goals.</p>
          <Button className="mt-3" onClick={() => navigate("/goals")}>
            View Goals
          </Button>
        </Card>

         {/* Notifications Card */}
        <Card title="Notifications">
          <p>View all your notifications.</p>
          <Button className="mt-3" onClick={() => navigate("/notifications")}>
            View Notifications
          </Button>
        </Card>

        {/* ✅ Feedback Card */}
        <Card title="Feedback">
          <p>Share your thoughts to improve app.</p>
          <Button
            variant="outline"
            className="mt-3 bg-blue-700 text-white"
            onClick={() => setShowFeedback(true)}
          >
            Give Feedback
          </Button>
        </Card>

      </div>

      {/* ✅ Feedback Popup Modal */}
      {showFeedback && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white w-11/12 max-w-md p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-3 text-gray-800">
              Submit Feedback
            </h2>

            <textarea
              rows={5}
              value={feedbackMsg}
              onChange={(e) => setFeedbackMsg(e.target.value)}
              placeholder="Write your feedback..."
              className="w-full border rounded-md p-3 outline-none"
            ></textarea>

            <div className="flex justify-end gap-3 mt-4">
              <Button
                variant="outline"
                onClick={() => setShowFeedback(false)}
              >
                Cancel
              </Button>

              <Button onClick={handleSubmitFeedback}>
                Submit
              </Button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Dashboard;
