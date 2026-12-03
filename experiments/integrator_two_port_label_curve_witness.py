#!/usr/bin/env python3
"""Exact rational witness for generic birationality of one port label curve."""
from fractions import Fraction as F

def zeta(v):
    return -((v-F(4))*(v**3+v-F(76)))/(v-F(5))

def nu(v):
    return F(33)*(v*v-F(4)*v+F(49))/(F(4)*(F(3)*v*v-F(16)*v+F(59)))

v0=F(0)
v1=F(137,22)
assert nu(v0)==nu(v1)==F(1617,236)
assert zeta(v0)==F(304,5)
assert zeta(v1)==F(-3318231,10648)
assert zeta(v0)!=zeta(v1)

print("same_nu_distinct_zeta=PASS")
print("single_port_joint_map_generic_degree_one_witness=PASS")
