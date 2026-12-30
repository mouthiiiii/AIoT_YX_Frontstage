import { createRouter, createWebHashHistory } from 'vue-router'


const router = createRouter({
    history: createWebHashHistory(),
    scrollBehavior(to, from, savedPosition) {
      //進到頁面都會回到頂端
      return { top: 0, behavior: "smooth" };
    },
    routes: [
      {
        path: "/Standby",
        name: "Standby",
        component: () => import("../views/Standby.vue")
      },
      {
        path: "/",
        name: "Home",
        component: () => import("../views/Home.vue")
      },
      {
        path: "/News",
        name: "News",
        component: () => import("../views/News.vue"),
        children: [
          {
            path: "",
            name: "NewsHome",
            component: () => import("../views/news_inner/NewsHome.vue")
          },
          {
            path: "NewsInner",
            name: "NewsInner",
            component: () => import("../views/news_inner/NewsInner.vue")
          }
        ]
      },
      {
        path: "/FloorGuide",
        name: "FloorGuide",
        component: () => import("../views/FloorGuide.vue"),
        children: [
          {
            path: "",
            name: "FloorGuideHome",
            component: () => import("../views/floor-guide_inner/FloorGuideHome.vue"),
          },
          {
            path: "SearchResult",
            name: "SearchResult",
            component: () => import("../views/floor-guide_inner/SearchResult.vue")
          },
          {
            path: "BrandInner",
            name: "BrandInner",
            component: () => import("../views/floor-guide_inner/BrandInner.vue")
          }
        ]
      },
      {
        path: "/CategoryNavigation",
        name: "CategoryNavigation",
        component: () => import("../views/CategoryNavigation.vue"),
        children: [
          {
            path: "",
            name: "CategoryNavigationHome",
            component: () => import("../views/category-navigation_inner/CategoryNavigationHome.vue")
          },
          {
            path: "CategoryNavigationInner",
            name: "CategoryNavigationInner",
            component: () => import("../views/category-navigation_inner/CategoryNavigationInner.vue")
          }
        ]
      },
      {
        path: "/IntelligenRecommendation",
        name: "IntelligenRecommendation",
        component: () => import("../views/IntelligenRecommendation.vue")
      },
      {
        path: "/CustomerService",
        name: "CustomerService",
        component: () => import("../views/CustomerService.vue"),
      },
      {
        path: "/MemberArea",
        name: "MeberArea",
        component: () => import("../views/MemberArea.vue"),
        children: [
          {
            path: "",
            name: "MemberAreaHome",
            component: () => import("../views/member-area_inner/MemberAreaHome.vue")
          },
          {
            path: "MemberAreaInner",
            name: "MemberAreaInner",
            component: () => import("../views/member-area_inner/MemberAreaInner.vue")
          }
        ]
      },
      {
        path: "/TrafficInfo",
        name: "TrafficInfo",
        component: () => import("../views/TrafficInfo.vue"),
      },
      {
        path: "/Sticker",
        name: "Sticker",
        component: () => import("../views/Sticker.vue"),
        children: [
          {
            path: "",
            name: "StickerHome",
            component: () => import("../views/sticker_inner/StickerHome.vue")
          },
          {
            path: "TakePhoto",
            name: "TakePhoto",
            component: () => import("../views/sticker_inner/TakePhoto.vue"),
          },
          {
            path: "PhotoConfirm",
            name: "PhotoConfirm",
            component: () => import("../views/sticker_inner/PhotoConfirm.vue"),
          },
          {
            path: "SendEmail",
            name: "SendEmail",
            component: () => import("../views/sticker_inner/SendEmail.vue")
          },
          {
            path: "PhotoReceive",
            name: "PhotoReceive",
            component: () => import("../views/sticker_inner/PhotoReceive.vue"),
          },
        ]
      }
    ],
  });
  
  /* 前置守衛 */
  router.beforeEach((to, from) => {
    // ...
    // 返回 false 以取消导航
    // return false
    return true;
  });
  
  export default router;
  