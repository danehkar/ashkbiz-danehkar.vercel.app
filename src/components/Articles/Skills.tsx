import { sortedSkills } from 'src/helpers/utils';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import React from 'react';
import { Heading } from '../Heading/Heading';
import Prose from '../Prose/Prose';
import { SectionHeading } from '../SectionHeading/SectionHeading';

const Skills: React.FC = () => {
  return (
    <article>
      <SectionHeading icon={faCheck} level={3} text="Skills &amp; Expertise" />

      <div className="mt-2 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sortedSkills.map((skill) => (
          <div key={skill._id}>
            <Heading level={4}>{skill.title}</Heading>

            <Prose className="text-neutral-11" html={skill.body.html} />
          </div>
        ))}
      </div>
    </article>
  );
};

export default Skills;
