
/* eslint-disable perfectionist/sort-named-imports */
/* eslint-disable perfectionist/sort-named-imports */
/* eslint-disable react/prop-types */
/* eslint-disable */import React, { useEffect, useState } from "react";
import { faker } from "@faker-js/faker";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Unstable_Grid2";
import Typography from "@mui/material/Typography";
import Iconify from "src/components/iconify";
import { analyticsService}  from "src/services/ApiService";
import AppTasks from "../app-tasks";
import AppNewsUpdate from "../app-news-update";
import AppOrderTimeline from "../app-order-timeline";
import AppCurrentVisits from "../app-current-visits";
import AppWebsiteVisits from "../app-website-visits";
import AppWidgetSummary from "../app-widget-summary";
import AppTrafficBySite from "../app-traffic-by-site";
import AppCurrentSubject from "../app-current-subject";
import AppConversionRates from "../app-conversion-rates";


// ----------------------------------------------------------------------

export default function AppView() {
  const [counts, setCounts] = useState({
    categories: 0,
    subcategories: 0,
    products: 0,
  });

  useEffect(() => {
    const fetchCounts = async () => {
      const data = await analyticsService.getAnalyticsCounts();
      setCounts(data);
    };
    fetchCounts();
  }, []);

  return (
    <Container maxWidth="xl">
      <Typography variant="h4" sx={{ mb: 5 }}>
        Hi, Welcome back 👋
      </Typography>

      <Grid container spacing={3}>
        {/* Category Count */}
        <Grid xs={12} sm={6} md={3}>
          <AppWidgetSummary
            title="Categories"
            total={counts.categories}
            color="success"
            icon={<img alt="icon" src="/assets/icons/glass/ic_glass_bag.png" />}
          />
        </Grid>

        {/* Subcategory Count */}
        <Grid xs={12} sm={6} md={3}>
          <AppWidgetSummary
            title="Subcategories"
            total={counts.subcategories}
            color="info"
            icon={<img alt="icon" src="/assets/icons/glass/ic_glass_users.png" />}
          />
        </Grid>

        {/* Product Count */}
        <Grid xs={12} sm={6} md={3}>
          <AppWidgetSummary
            title="Products"
            total={counts.products}
            color="warning"
            icon={<img alt="icon" src="/assets/icons/glass/ic_glass_buy.png" />}
          />
        </Grid>

        {/* Total Orders */}
        <Grid xs={12} sm={6} md={3}>
          <AppWidgetSummary
            title="Total Orders"
            total={1248}
            color="secondary"
            icon={<img alt="icon" src="/assets/icons/glass/ic_glass_message.png" />}
          />
        </Grid>

        {/* E-commerce specific charts */}
        <Grid xs={12} md={6} lg={8}>
          <AppWebsiteVisits
            title="Sales Overview"
            subheader="(+12%) than last year"
            chart={{
              labels: [
                "01/01/2023",
                "02/01/2023",
                "03/01/2023",
                "04/01/2023",
                "05/01/2023",
                "06/01/2023",
                "07/01/2023",
                "08/01/2023",
                "09/01/2023",
                "10/01/2023",
                "11/01/2023",
              ],
              series: [
                {
                  name: "Spices",
                  type: "column",
                  fill: "solid",
                  data: [23, 11, 22, 27, 13, 22, 37, 21, 44, 22, 30],
                },
                {
                  name: "Herbs",
                  type: "area",
                  fill: "gradient",
                  data: [44, 55, 41, 67, 22, 43, 21, 41, 56, 27, 43],
                },
                {
                  name: "Supplements",
                  type: "line",
                  fill: "solid",
                  data: [30, 25, 36, 30, 45, 35, 64, 52, 59, 36, 39],
                },
              ],
            }}
          />
        </Grid>

        <Grid xs={12} md={6} lg={4}>
          <AppCurrentVisits
            title="Sales by Category"
            chart={{
              series: [
                { label: "Whole Spices", value: 4344 },
                { label: "Powdered Spices", value: 5435 },
                { label: "Ayurvedic Herbs", value: 1443 },
                { label: "Oils & Extracts", value: 4443 },
              ],
            }}
          />
        </Grid>

        <Grid xs={12} md={6} lg={8}>
          <AppConversionRates
            title="Top Selling Regions"
            subheader="(+8%) than last year"
            chart={{
              series: [
                { label: "Maharashtra", value: 400 },
                { label: "Karnataka", value: 430 },
                { label: "Delhi", value: 448 },
                { label: "Gujarat", value: 470 },
                { label: "Tamil Nadu", value: 540 },
                { label: "Kerala", value: 580 },
                { label: "West Bengal", value: 690 },
                { label: "Rajasthan", value: 1100 },
                { label: "Uttar Pradesh", value: 1200 },
                { label: "Punjab", value: 1380 },
              ],
            }}
          />
        </Grid>

        <Grid xs={12} md={6} lg={4}>
          <AppOrderTimeline
            title="Order Timeline"
            list={[
              { id: '1', title: 'Order #3928 placed', type: 'order1', time: faker.date.recent() },
              { id: '2', title: 'Payment received for Order #3927', type: 'order2', time: faker.date.recent() },
              { id: '3', title: 'Order #3926 shipped', type: 'order3', time: faker.date.recent() },
              { id: '4', title: 'New Customer Registered', type: 'order4', time: faker.date.recent() },
              { id: '5', title: 'Order #3925 delivered', type: 'order5', time: faker.date.recent() },
            ]}
          />
        </Grid>

        <Grid xs={12} md={6} lg={8}>
          <AppNewsUpdate
            title="Recently Added Products"
            list={[
              {
                id: '1',
                title: 'Organic Turmeric Powder (500g)',
                description: 'Freshly ground organic turmeric from Kerala.',
                image: 'https://loremflickr.com/300/300/turmeric?lock=1',
                postedAt: faker.date.recent(),
              },
              {
                id: '2',
                title: 'Premium Kashmiri Saffron (2g)',
                description: 'Grade A Saffron strands for premium cooking.',
                image: 'https://loremflickr.com/300/300/saffron?lock=2',
                postedAt: faker.date.recent(),
              },
              {
                id: '3',
                title: 'Whole Black Pepper (1kg)',
                description: 'Bold, spicy black pepper from the Malabar coast.',
                image: 'https://loremflickr.com/300/300/pepper?lock=3',
                postedAt: faker.date.recent(),
              },
              {
                id: '4',
                title: 'Ayurvedic Ashwagandha Root',
                description: 'Natural stress relief and immunity booster.',
                image: 'https://loremflickr.com/300/300/herb?lock=4',
                postedAt: faker.date.recent(),
              },
              {
                id: '5',
                title: 'Cold Pressed Coconut Oil',
                description: '100% pure cold-pressed coconut oil for cooking and skin.',
                image: 'https://loremflickr.com/300/300/oil?lock=5',
                postedAt: faker.date.recent(),
              },
            ]}
          />
        </Grid>

      </Grid>
    </Container>
  );
}
