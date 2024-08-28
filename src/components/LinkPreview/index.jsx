import * as React from 'react';
import './style.css';
import LinkPreviewer from './Previewer';
export default function LinkPreview(props) {
  // Write your code here
  // Documentation on how to screenshot any website:
  // https://microlink.io/screenshot
  return (
    <div className="container">
      <div>
        Checkout my
        <LinkPreviewer url="https://twitter.com/Ashish02991577">
          <span className="link">Twitter</span>
        </LinkPreviewer>{' '}
        Profile
      </div>
      <div>
        And my
        <LinkPreviewer url="https://github.com/ashishcas">
          <span className="link">GitHub</span>
        </LinkPreviewer>{' '}
        Profile
      </div>
      {/* <div>
        And my
        <LinkPreviewer url="https://manuarora.in">
          <span className="link">Portfolio</span>
        </LinkPreviewer>{' '}
        website
      </div> */}
    </div>
  );
}
