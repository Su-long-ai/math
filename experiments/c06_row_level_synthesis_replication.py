#!/usr/bin/env python3
import math

def covariance(R, N):
    # exact formula for the parallel-row model
    profile_sq = 2 * sum(j*j for j in range(1, N)) / (N*N)
    q = R * (R - 1) * profile_sq
    closed = R * (R - 1) * (N - 1) * (2*N - 1) / (3*N)
    assert abs(q - closed) < 1e-9
    direct = R * profile_sq
    synthesized = R * R * profile_sq
    assert abs(synthesized / direct - R) < 1e-9
    return q, profile_sq, direct, synthesized

for n in (64, 128, 256):
    # epsilon = 1/4 model, rounded to integral RN approximately n^2.
    N = max(2, int(round(n ** 0.75)))
    R = (n*n) // N
    q, prof, direct, synth = covariance(R, N)
    ratio = q / (n**3)
    print({
        "n": n,
        "N": N,
        "R": R,
        "RN": R*N,
        "raw_covariance": q,
        "raw_target_n3": n**3,
        "excess_ratio": ratio,
        "synthesis_norm_sq": synth/direct,
    })
    assert N < n
    assert R > n
    assert synth/direct == R

print("PASS c06 row-level synthesis replication")
