import React from "react";
import { Bounce, ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function ToastComponent({}: {}) {
  return (
    <>
      <ToastContainer
        autoClose={3000}
        hideProgressBar={false}
        limit={3}
        position="bottom-right"
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  );
}
