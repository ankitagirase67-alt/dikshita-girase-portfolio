import Container from '../components/common/Container';
import SectionTitle from '../components/common/SectionTitle';
import Reveal from '../components/common/Reveal';
import ProjectCard from '../components/ui/ProjectCard';
import { academicProjects, featuredProjects } from '../data/projects';

function ProjectGrid({ projects, featured = false }) {
  return <div className={`projects-grid ${featured ? 'projects-grid--featured' : ''}`}>{projects.map((project, index) => <Reveal key={project.name} delay={(index % 3) * 70}><ProjectCard project={project} featured={featured} /></Reveal>)}</div>;
}

export default function Projects() {
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <Container>
        <Reveal><SectionTitle index="04" eyebrow="Selected work" title="A few things I’ve helped bring to life." description="A selection of product, platform, and learning projects." id="work-title" /></Reveal>
        <ProjectGrid projects={featuredProjects} featured />
        <div className="academic-heading"><span className="eyebrow">Outside the day job</span><h3>Experiments &amp; academic work</h3></div>
        <ProjectGrid projects={academicProjects} />
      </Container>
    </section>
  );
}
