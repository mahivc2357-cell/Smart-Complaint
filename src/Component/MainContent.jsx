import React from "react";
import img1 from "../assets/img1.png";

function MainContent() {
  return (
    <div class="container my-5">
      <div class="row p-4 pb-0 pe-lg-0 pt-lg-5 align-items-center rounded-3 border shadow-lg">
        <div class="col-lg-7 p-3 p-lg-5 pt-lg-3">
          <h1 class="display-4 fw-bold lh-1 text-body-emphasis">
            Smart Complaint And Civic Issue Management
          </h1>
          <p class="lead">
            The Smart Complaint and Civic Issue Management System is a digital
            platform designed to help citizens report and manage civic issues
            efficiently. Users can submit complaints related to problems such as
            potholes, garbage, water supply, or street lights by providing
            details, photos, and location information. The system forwards these
            complaints to the concerned authorities and allows users to track
            the status in real time. This project improves transparency, reduces
            manual effort, and ensures faster resolution of civic problems.
          </p>
          <div class="d-grid gap-2 d-md-flex justify-content-md-start mb-4 mb-lg-3">
            <button
              type="button"
              class="btn btn-primary btn-lg px-4 me-md-2 fw-bold"
            >
              Report Issue -&gt;
            </button>
          </div>
        </div>
        <div class="col-lg-4 offset-lg-1 p-0 overflow-hidden shadow-lg">
          <img class="rounded-lg-3" src={img1} alt="" width="720" />
        </div>
      </div>
    </div>
  );
}

export default MainContent;
