import { useState, useEffect } from 'react';
import { toast } from "@/hooks/use-toast";

const EmailCollector = () => {
  const [email, setEmail] = useState(() => {
    return localStorage.getItem("userEmail") || "";
  });
  
  const [isSubmitted, setIsSubmitted] = useState(!!localStorage.getItem("userEmail"));
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address",
        variant: "destructive",
      });
      return;
    }
    
    // Store email in localStorage
    localStorage.setItem("userEmail", email);
    setIsSubmitted(true);
    
    toast({
      title: "Email Saved",
      description: "You'll receive notifications for due tasks at this email",
    });
  };
  
  const handleEdit = () => {
    setIsSubmitted(false);
  };
  
  return (
    <div className="bg-green-50 p-4 rounded-lg mb-4">
      <h3 className="text-sm font-medium text-green-700 mb-2">Task Notifications</h3>
      
      {isSubmitted ? (
        <div>
          <p className="text-sm text-green-600 mb-2">
            Notifications will be sent to: <strong>{email}</strong>
          </p>
          <button
            onClick={handleEdit}
            className="text-xs text-green-700 underline"
          >
            Change email
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-2">
          <p className="text-xs text-green-600 mb-1">
            Enter your email to receive notifications for due tasks
          </p>
          <div className="flex space-x-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="flex-grow px-3 py-1 text-sm border border-green-200 rounded-md focus:outline-none focus:ring-1 focus:ring-red-500"
              required
            />
            <button
              type="submit"
              className="px-3 py-1 bg-green-600 text-white text-sm rounded-md hover:bg-green-700"
            >
              Save
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default EmailCollector;
