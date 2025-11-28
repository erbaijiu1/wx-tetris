// src/components/common/BaseFunctionComponent.js
import React from 'react';

const depEqual = (prevProps, nextProps) => {
  prevProps = prevProps || {};
  nextProps = nextProps || {};

  if (Object.keys(prevProps).length !== Object.keys(nextProps).length) {
    return false;
  }
  
  for (const key in nextProps) {
    if (prevProps[key] !== nextProps[key]) {
      return false;
    }
  }
  
  return true;
};

const MemoBaseComponent = funcComponent => React.memo(funcComponent, depEqual);

export default MemoBaseComponent;