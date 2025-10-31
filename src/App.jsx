import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ObjectCard from "./components/ObjectCard";
import SubjectCard from "./components/SubjectCard";
import Footer from "./components/Footer";




export default function App(){
  return (
    <div className="page-root">
      <Header />
      <main className="container">
        <Hero />

        <section className="who-section">
          <h2 className="section-title">SHOULD WHO LEARN PROGRAMING IN FPT APTECH?</h2>
          <div className="who-grid">
            {objects.map(o => <ObjectCard key={o.id} item={o} />)}
          </div>
        </section>

        <section className="techs-section">
          <h3 className="section-title">WHAT IS THE COURSE PROGRAM?</h3>
          <div className="tech-row">
            {subjects.map(s => <SubjectCard key={s.id} item={s} />)}
          </div>
          <p className="tech-desc">With a program design that includes 04 semesters with many important technologies such as ReactJS, PHP, Python, .NET Core, Spring boot brings learners to the world of programming quickly, most effectively. After graduation, students are confident in front of employers with 4 project semesters, practical products.</p>
        </section>
      </main>
      <Footer />
    </div>
  )
}
