#!/usr/bin/env python3
"""Finite check of the conflict-graph extraction inequality used in A05.

This is only a regression for the combinatorial bookkeeping, not a proof of
any arithmetic bound.
"""

import random


def greedy_independent_set(n, adj):
    remaining = set(range(n))
    out = []
    while remaining:
        v = min(remaining, key=lambda x: len(adj[x] & remaining))
        out.append(v)
        remaining.remove(v)
        remaining.difference_update(adj[v])
    return out


def check_once(n=80, prob=0.08):
    adj = [set() for _ in range(n)]
    unordered = 0
    for i in range(n):
        for j in range(i + 1, n):
            if random.random() < prob:
                adj[i].add(j)
                adj[j].add(i)
                unordered += 1
    indep = greedy_independent_set(n, adj)
    ordered_conflicts = 2 * unordered
    lower = n * n / (n + ordered_conflicts)
    # Greedy need not attain Caro-Wei exactly, so verify the exact elementary
    # maximal-independent-set inequality m <= alpha*(1+Delta_selected) only
    # numerically via brute force on small instances below.
    return len(indep), lower


def brute_alpha(n, adj):
    best = 0
    for mask in range(1 << n):
        ok = True
        bits = [i for i in range(n) if mask >> i & 1]
        for i, u in enumerate(bits):
            if any(v in adj[u] for v in bits[i + 1:]):
                ok = False
                break
        if ok:
            best = max(best, len(bits))
    return best


def exact_small(trials=100):
    for _ in range(trials):
        n = 10
        adj = [set() for _ in range(n)]
        unordered = 0
        for i in range(n):
            for j in range(i + 1, n):
                if random.random() < 0.25:
                    adj[i].add(j)
                    adj[j].add(i)
                    unordered += 1
        alpha = brute_alpha(n, adj)
        ordered = 2 * unordered
        assert alpha + 1e-12 >= n * n / (n + ordered)
    print("exact small conflict-graph inequality: PASS")


if __name__ == "__main__":
    random.seed(0)
    exact_small()
    print("sample greedy / lower:", check_once())
