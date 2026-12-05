import { PrivateField, personal } from '@content';
import { faIdCard } from '@fortawesome/free-solid-svg-icons';
import React from 'react';
import { SectionHeading } from '../SectionHeading/SectionHeading';

interface ContactInformationProps {
  privateInformation?: PrivateField[];
}

export const ContactInformation: React.FC<ContactInformationProps> = ({
  privateInformation,
}) => {
  return (
    <article>
      <SectionHeading icon={faIdCard} level={3} text="Contact Information" />

      <ul className="mt-2">
        <li>
          <strong>Location:</strong> {personal.location}
        </li>

        <li className="mt-2">
          <strong>Affiliation:</strong>{' '}
          <a href="https://sti.usra.edu/">USRA/STI</a>
        </li>
        <li className="mt-2">
          <strong>Academic website:</strong>{' '}
          <a href="https://danehkar.net/">danehkar.net</a>
        </li>
        <li className="mt-2">
          <strong>Software portfolio:</strong>{' '}
          <a href="https://danehkar.github.io/">danehkar.github.io</a>
        </li>
        <li className="mt-2">
          <strong>ORCID:</strong>{' '}
          <a href="https://orcid.org/0000-0003-4552-5997">0000-0003-4552-5997</a>
        </li>
        <li className="mt-2">
          <strong>Google Scholar:</strong>{' '}
          <a href="https://scholar.google.com/citations?user=a2LX8coAAAAJ">Publication profile</a>
        </li>

        {/* private access required */}
        {privateInformation?.map((privateField) => (
          <li className="mt-3" key={privateField.label}>
            <strong>{privateField.label}</strong>{' '}
            <div dangerouslySetInnerHTML={{ __html: privateField.body.html }} />
          </li>
        ))}
      </ul>
    </article>
  );
};
