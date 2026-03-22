'use client';

interface Project {
  id: string;
  title: string;
  description: string;
  author: string;
  date: string;
  tags: string[];
  language: string;
  repo: string;
}

const FEATURED_PROJECTS: Project[] = [
  {
    id: "1",
    title: "Kaifeng Jewish Community Historical Analysis",
    description:
      "Exploring the historical presence and cultural adaptation of the Jewish community in Kaifeng, China during the Ming Dynasty using computational text analysis.",
    author: "Prashaant Ranganathan",
    date: "October 4, 2025",
    tags: ["jewish-studies", "chinese-history", "cultural-adaptation", "ming-dynasty"],
    language: "Python",
    repo: "https://github.com/prashaant1926/kaifeng-jewish-community-historical-analysis",
  },
  {
    id: "2",
    title: "RNA Vaccine Dosage Optimization",
    description:
      "Optimizing RNA vaccine dosages for veterinary applications across different species using comparative immunology and machine learning models.",
    author: "Prashaant Ranganathan",
    date: "October 3, 2025",
    tags: ["rna-vaccines", "veterinary-medicine", "immunology"],
    language: "R",
    repo: "https://github.com/prashaant1926/rna-vaccine-dosage-optimization-veterinary-applications",
  },
  {
    id: "3",
    title: "Exploratory Research Methodology Framework",
    description:
      "Developing standardized frameworks for exploratory research methodology and experimental design validation across disciplines.",
    author: "Belinda Mo",
    date: "October 2, 2025",
    tags: ["methodology", "experimental-design", "reproducibility"],
    language: "Julia",
    repo: "https://github.com/belindamo/exploratory-research-methodology-framework",
  },
  {
    id: "4",
    title: "The Human Antigenome Bias Map",
    description:
      "Mapping systematic biases in the human antigenome to improve therapeutic antibody development and accelerate drug discovery.",
    author: "Prashaant Ranganathan",
    date: "August 25, 2025",
    tags: ["immunology", "bioinformatics", "therapeutics"],
    language: "Python",
    repo: "https://github.com/prashaant1926/the-human-antigenome-bias-map",
  },
  {
    id: "5",
    title: "Zero-Day Malware Detection with Deep Learning",
    description:
      "Comparative analysis of ensemble deep learning vs traditional methods for zero-day malware detection using behavioral features.",
    author: "Prashaant Ranganathan",
    date: "August 24, 2025",
    tags: ["machine-learning", "cybersecurity", "deep-learning"],
    language: "Python",
    repo: "https://github.com/prashaant1926/ensemble-deep-learning-malware-detection",
  },
  {
    id: "6",
    title: "CoSci Public Research Example",
    description:
      "Best practices for organizing computational science research with version control, reproducibility, and open science standards.",
    author: "B Mo",
    date: "September 15, 2025",
    tags: ["open-science", "reproducibility", "best-practices"],
    language: "Jupyter Notebook",
    repo: "https://github.com/totoandindra/cosci-public-research-example",
  },
];

export default function FeaturedProjects() {
  return (
    <section className="py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Journal Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="mb-6">
            <h2
              className="text-2xl sm:text-3xl font-bold text-black tracking-wide mb-3"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              FEATURED PROJECTS
            </h2>
            <div className="h-0.5 w-32 bg-black mx-auto"></div>
          </div>
          <p
            className="text-sm text-gray-600 uppercase tracking-widest"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Cutting-edge research from scientists around the world
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURED_PROJECTS.map((project, index) => (
            <a
              key={project.id}
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gray-300 bg-white hover:shadow-lg transition-all duration-200 group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              {/* Article Header */}
              <div className="p-5 border-b border-gray-200">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-gray-800 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs font-bold">
                        {project.author[0]}
                      </span>
                    </div>
                    <div>
                      <div
                        className="text-xs font-medium text-gray-900"
                        style={{ fontFamily: 'Georgia, serif' }}
                      >
                        {project.author}
                      </div>
                      <div className="text-xs text-gray-500">{project.date}</div>
                    </div>
                  </div>
                  <span className="text-xs text-gray-500 font-medium bg-gray-100 px-2 py-0.5 rounded">
                    {project.language}
                  </span>
                </div>

                {/* Title */}
                <h3
                  className="text-sm font-bold text-gray-900 mb-2 leading-snug group-hover:text-gray-700 transition-colors"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  {project.title}
                </h3>

                {/* Description */}
                <p
                  className="text-xs text-gray-700 leading-relaxed"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  {project.description}
                </p>
              </div>

              {/* Tags */}
              <div className="p-5 pt-3">
                <div className="text-xs text-gray-500 mb-2 font-medium uppercase tracking-wide">
                  Keywords
                </div>
                <div className="flex flex-wrap gap-1">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs bg-gray-100 text-gray-700 border border-gray-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Browse All */}
        <div className="text-center mt-16 border-t border-gray-300 pt-8">
          <a
            href="https://platform.co-sci.org/community"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-gray-700 hover:text-gray-900 uppercase tracking-wide transition-colors"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Browse All Publications &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
