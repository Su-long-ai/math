#!/usr/bin/env python3
"""Congruence regression for C04 checkpoint 97."""

# Abstract modular check: distinct q-columns and q|h imply U != 0, +/-h.
for q in [5, 7, 11, 13, 17]:
    for C in range(q):
        for Cp in range(q):
            if C == Cp:
                continue
            Umod = (Cp-C) % q
            assert Umod != 0
            # h mod q = 0, so U cannot equal 0,+h,-h as integers.
            assert Umod != 0

print("PASS: distinct q-columns exclude U=0,+h,-h")
