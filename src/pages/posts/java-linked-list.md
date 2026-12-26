---
layout: ../../layouts/Post.astro
title: Java 学习笔记：单链表的头插和尾插
date: 2026-12-26
description: 数据结构第一站，记录单链表两种插入方式的思路和我踩过的坑。
tags: [Java, 数据结构]
---

学数据结构，单链表是第一个坎。记录一下头插法和尾插法的思路，免得以后又混。

## 先想清楚结构

单链表就是一串节点，每个节点存一个值和指向下一个节点的引用：

```java
class Node {
    int val;
    Node next;
    Node(int val) {
        this.val = val;
    }
}
```

链表类里只需要记住头节点 `head`，顺着 `next` 就能走到尾。

## 头插法：新节点当新头

```java
public void addFirst(int val) {
    Node node = new Node(val);
    node.next = head;  // 先接上原来的头
    head = node;       // 再让 head 指向新节点
}
```

顺序不能反：如果先 `head = node`，原来的链表就找不回来了。**先接后，再换头**，这是我当时卡住的地方。

特点：不用遍历，O(1)；但插入顺序和最终顺序是反的。

## 尾插法：走到尾巴再接

```java
public void addLast(int val) {
    Node node = new Node(val);
    if (head == null) {   // 空链表，新节点就是头
        head = node;
        return;
    }
    Node cur = head;
    while (cur.next != null) {
        cur = cur.next;
    }
    cur.next = node;
}
```

两个要点：一是**空链表要单独处理**，忘了就会空指针；二是循环条件是 `cur.next != null`，停在最后一个节点上，而不是走过头。

特点：保持插入顺序，但每次要遍历到尾，O(n)。想优化就再维护一个 `tail` 指针。

## 一句话总结

头插快但逆序，尾插保序但要走完全程。选哪个，看你要的是速度还是顺序。
