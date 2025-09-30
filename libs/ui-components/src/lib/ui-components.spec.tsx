import { render } from '@testing-library/react';

import MyMonorepoUiComponents from './ui-components';

describe('MyMonorepoUiComponents', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<MyMonorepoUiComponents />);
    expect(baseElement).toBeTruthy();
  });
});
