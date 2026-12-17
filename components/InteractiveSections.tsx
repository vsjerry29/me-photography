"use client";

import { useState } from "react";
import { SERVICE_CONCEPTS } from "@/data/studioContent";
import BeforeAfterSlider from "./BeforeAfterSlider";
import ExplorePondicherry from "./ExplorePondicherry";
import BehindTheLens from "./BehindTheLens";
import ServiceSelector from "./ServiceSelector";
import GoogleReviews from "./GoogleReviews";
import EnquiryForm from "./EnquiryForm";
import FaqSection from "./FaqSection";

export default function InteractiveSections() {
  const [selectedServiceId, setSelectedServiceId] = useState(
    SERVICE_CONCEPTS[0].id
  );
  const [selectedShootType, setSelectedShootType] = useState(
    SERVICE_CONCEPTS[0].shootTypeValue
  );
  const [selectedLocation, setSelectedLocation] = useState("");

  return (
    <>
      <BeforeAfterSlider />
      <ExplorePondicherry
        onSelectLocation={(loc) => setSelectedLocation(loc)}
      />
      <BehindTheLens />
      <ServiceSelector
        selectedId={selectedServiceId}
        onSelect={(id, shootTypeValue) => {
          setSelectedServiceId(id);
          setSelectedShootType(shootTypeValue);
        }}
        onEnquireClick={(shootTypeValue) => {
          setSelectedShootType(shootTypeValue);
        }}
      />
      <GoogleReviews />
      <EnquiryForm
        selectedShootType={selectedShootType}
        selectedLocation={selectedLocation}
      />
      <FaqSection />
    </>
  );
}
