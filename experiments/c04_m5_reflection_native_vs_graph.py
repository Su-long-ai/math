#!/usr/bin/env python3
"""Exact regression for C04 checkpoint 54."""

p = 47

def inv(a):
    return pow(a % p, p - 2, p)

def P(x):
    return (x**3 + x) % p

def G(c):
    x,y = c
    return (P(x)-P(y)) % p

def Phi(c):
    x,y = c
    return 3*(x*x+y*y) % p

def Wgr(c,d):
    x,y = c
    z,w = d
    j = (x-y) % p
    q = (z-w) % p
    return ((z-x)*(G(c)-G(d))*inv(j-q)) % p

src=(0,1)
dp=(2,13)
dm=(34,45)

assert (dp[0]-dp[1]) % p == (dm[0]-dm[1]) % p
assert (dp[0]+dp[1]) % p == -(dm[0]+dm[1]) % p

assert G(dp)==G(dm)
assert Phi(dp)==Phi(dm)==2
assert Phi(src)==3

assert Wgr(src,dp)==26
assert Wgr(src,dm)==19
assert Wgr(src,dp)!=Wgr(src,dm)

print("PASS: native potential reflection-blind, literal graph voltage separates")
