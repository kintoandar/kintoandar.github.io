---
author_on_phones: false   # hide the author card on phones and tablets
title: Publications
seo_title: Hands-On Infrastructure Monitoring with Prometheus
excerpt: "Book by Joel Bastos: Prometheus, PromQL, Alertmanager, Grafana, Kubernetes Operator and Thanos, from fundamentals to scaling."
permalink: /publications/
header:
  image: /images/publications.jpg
# Same Book (@id) and author (@id) as on www.prombook.info and www.kintoandar.com
schema:
  "@type": Book
  "@id": https://www.prombook.info/#book
  name: Hands-On Infrastructure Monitoring with Prometheus
  url: https://www.prombook.info/
  image: https://blog.kintoandar.com/images/prombook_front.png
  isbn: "9781789612349"
  datePublished: "2019-06-11"
  inLanguage: en
  publisher:
    "@type": Organization
    name: Packt Publishing
  author:
    - "@type": Person
      "@id": https://www.kintoandar.com/#joel
      name: Joel Bastos
      url: https://www.kintoandar.com/
  contributor:
    "@type": Person
    name: Brian Brazil
    roleName: Technical reviewer
  sameAs:
    - https://www.oreilly.com/library/view/hands-on-infrastructure-monitoring/9781789612349/
---

<article class="pub" id="hands-on-infrastructure-monitoring-with-prometheus">
<header class="pub__head">
  <img class="pub__cover" src="/images/prombook_front.png" alt="Hands-On Infrastructure Monitoring with Prometheus book cover">
  <div>
    <p class="pub__kind">Book &middot; Packt Publishing</p>
    <h2>Hands-On Infrastructure Monitoring with Prometheus</h2>
    <p>Implement and scale queries, dashboards, and alerting across machines and containers.</p>
    <p class="pub__actions">
      <a class="btn btn--info" href="https://www.prombook.info">Book website</a>
      <a class="btn" href="https://amzn.to/2QBHlL2">Amazon</a>
      <a class="btn" href="https://www.oreilly.com/library/view/hands-on-infrastructure-monitoring/9781789612349/">O'Reilly</a>
    </p>
  </div>
</header>
<div class="pub__details">

Prometheus is an open source monitoring system. It provides a modern time series database, a robust query language, several metric visualization possibilities and a reliable alerting solution for traditional and cloud-native infrastructure.

This book covers the fundamental concepts around monitoring and explores Prometheus architecture, its data model, and how metric aggregation works. Multiple test environments are included to help explore different configuration scenarios, like the use of various exporters and integrations. You’ll delve into PromQL, supported by several examples, and then apply that knowledge to alerting and recording rules, as well as how to test them. After that, alert routing with Alertmanager and creating visualizations with Grafana is thoroughly covered. In addition, this book covers several service discovery mechanisms and even provides an example of how to create your own. Finally, you’ll learn about Prometheus federation, cross-sharding aggregation and also long-term storage with the help of Thanos.

By the end of this book, you’ll be able to implement and scale Prometheus as a full monitoring system on-premises, in cloud environments, in standalone instances or using container orchestration with Kubernetes.

<h3>What you will learn</h3>

* Grasp monitoring fundamentals and implement them using Prometheus
* Discover how to extract metrics from common infrastructure services
* Find out how to take full advantage of PromQL
* Design a highly available, resilient, and scalable Prometheus stack
* Explore the power of Kubernetes Prometheus Operator
* Understand concepts such as federation and cross-shard aggregation
* Unlock seamless global views and long-term retention in cloud-native apps with Thanos

<details class="pub__chapters">
<summary>Table of contents</summary>

1. Monitoring Fundamentals
2. An Overview of the Prometheus Ecosystem
3. Setting Up a Test Environment
4. Prometheus Metrics Fundamentals
5. Running a Prometheus Server
6. Exporters and Integrations
7. Prometheus Query Language - PromQL
8. Troubleshooting and Validation
9. Defining Alerting and Recording Rules
10. Discovering and Creating Grafana Dashboards
11. Understanding and Extending Alertmanager
12. Choosing the Right Service Discovery
13. Scaling and Federating Prometheus
14. Integrating Long-Term Storage with Prometheus

</details>

</div>
</article>

<article class="pub" id="yellow-box-podcast">
<header class="pub__head">
  <img class="pub__cover" src="/images/yellowbox.png" alt="Yellow Box Podcast episode artwork">
  <div>
    <p class="pub__kind">Podcast &middot; Mindera Yellow Box</p>
    <h2>Monitoring with Prometheus</h2>
    <p>I was invited to the <a href="https://mindera.com/">Mindera</a> Yellow Box show to share what drove me to write a book on modern monitoring with Prometheus, the technology behind it, its ecosystem and how it behaves at scale.</p>
    <audio controls preload="none" src="/images/mindera_yellow_box.mp3"></audio>
  </div>
</header>
</article>

<article class="pub" id="programar-magazine">
<header class="pub__head">
  <img class="pub__cover" src="/images/programar_managzine.png" alt="Programar magazine, edition 37">
  <div>
    <p class="pub__kind">Article &middot; Revista PROGRAMAR #37</p>
    <h2>Introduction to password auditing</h2>
    <p>The winning article of the 37th edition of Programar, a free Portuguese magazine that has been improving technology awareness and skills for more than a decade.</p>
    <p class="pub__actions">
      <a class="btn btn--info" href="/images/Revista_PROGRAMAR_37.pdf">Read the article (PDF, page 57)</a>
    </p>
  </div>
</header>
<div class="pub__details">

Written for a Portuguese infosec community, the article covers password strength auditing and the concepts around it: hashing, salting and the available attack vectors. It compares CPU and GPU based cracking to find collisions for widely used algorithms like MD5, SHA-1, SHA-256, SHA-512 and salted MD5, with the results presented side by side. It's written in Portuguese, but the data speaks for itself.

</div>
</article>
