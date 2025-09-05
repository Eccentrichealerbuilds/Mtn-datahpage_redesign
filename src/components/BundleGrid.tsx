import React from 'react';
import BundleCard from './BundleCard';
const BundleGrid = () => {
  const bundles = [{
    size: '1GB',
    type: 'Daily Plan',
    badge: {
      text: 'Popular',
      color: 'blue'
    },
    price: '₦300',
    originalPrice: '₦350',
    validity: '24 hours',
    delay: 0
  }, {
    size: '2.5GB',
    type: 'Weekly Plan',
    badge: {
      text: 'Best Value',
      color: 'indigo'
    },
    price: '₦1,000',
    originalPrice: '₦1,200',
    validity: '7 days',
    delay: 100
  }, {
    size: '10GB',
    type: 'Monthly Plan',
    badge: {
      text: 'Mega Deal',
      color: 'green'
    },
    price: '₦3,500',
    originalPrice: '₦4,000',
    validity: '30 days',
    delay: 200
  }, {
    size: '500MB',
    type: 'Night Plan',
    price: '₦150',
    validity: '12am-5am',
    delay: 0
  }, {
    size: '5GB',
    type: 'Monthly Plan',
    price: '₦2,000',
    originalPrice: '₦2,300',
    validity: '30 days',
    delay: 100
  }, {
    size: '20GB',
    type: '2-Month Plan',
    badge: {
      text: 'Exclusive',
      color: 'purple'
    },
    price: '₦5,000',
    originalPrice: '₦6,000',
    validity: '60 days',
    delay: 200
  }];
  return <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
      {bundles.map((bundle, index) => <BundleCard key={index} {...bundle} />)}
    </div>;
};
export default BundleGrid;