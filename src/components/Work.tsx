import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const projects = [
  {
    title: "Adaptive RAG",
    category: "Agentic AI Chatbot with Dynamic Query Routing",
    tools:
      "Python, FastAPI, LangGraph, LangChain, Qdrant, MongoDB, OpenAI, Tavily, Streamlit",
    image: "/images/adaptive-rag-banner.png",
    link: "https://github.com/Anshit18/Adaptive-Rag",
  },
  {
    title: "Programming Language for Uncertainity",
    category: "Probabilistic Programming Language & Inference Engine",
    tools:
      "JavaScript, Node.js, R, Bayesian Inference, MCMC, AST, HTML/CSS",
    image: "/images/ppl-banner.png",
    link: "https://github.com/Anshit18/ppl-project",
  },
  {
    title: "SAHAYAK",
    category: "AI-Powered Municipal Complaint App",
    tools:
      "Android, Java, Firebase, Machine Learning, REST APIs",
    image: "/images/sahayak-banner.png",
    link: "https://github.com/Anshit18/SAHAYAK-SWACHH",
  },
  {
    title: "Care For U",
    category: "Health & Medication Management App",
    tools:
      "Android, Java, Firebase, Offline-First Architecture, Hospital Navigation",
    image: "/images/care-for-u-banner.png",
    link: "https://github.com/Anshit18/Care-for-U",
  },
  {
    title: "Paraphrase Identification",
    category: "NLP Sentence Similarity System",
    tools:
      "Python, TensorFlow, CNN, RNN, MAN Models, NLP, 400k+ Sentence Pairs",
    image: "/images/placeholder.webp",
    link: "https://github.com/Anshit18",
  },
  {
    title: "Accu-Science",
    category: "Mental Health Assessment Android App",
    tools:
      "Android, Java, Interactive Quizzes, Personalized Feedback, Firebase",
    image: "/images/placeholder.webp",
    link: "https://github.com/Anshit18",
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          Featured <span>Projects</span>
        </h2>

        <div className="carousel-wrapper">
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">{project.category}</p>
                        <div className="carousel-tools">
                          <span className="tools-label">Tech Stack</span>
                          <p>{project.tools}</p>
                        </div>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage
                        image={project.image}
                        alt={project.title}
                        link={project.link}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${
                  index === currentIndex ? "carousel-dot-active" : ""
                }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;