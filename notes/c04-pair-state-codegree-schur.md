# C04 checkpoint 38 — fixed-center pair-state Schur bound gives (nJ_t^4)

**Issue:** #25  
**Branch:** `research/c04-codegree-transfer`  
**Status:** PROVED two-coordinate codegree upgrade. Scalar eighth remains OPEN.

Checkpoint 37 used only that any three outer transitions determine the fourth.
For the surviving large-(A_t) branch one can do better by pairing the two
outer records on each physical walk.

Fix the two center records.  A two-port walk is then represented by one
ordered outer pair.  Common boundary plus the physical one-character
holonomy defines a bipartite graph between the first-walk pair states and the
second-walk pair states.

That pair-state graph has maximum degree
[
nM^{o(1)}
]
in both directions.  Schur on this graph, with the true reciprocal-row
(ell^2) mass of pair states, yields
[
oxed{
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)},nJ_t^4.
}
]
On the high-(A_t) branch this improves checkpoint 37 by the factor
[
rac{nJ_t}{A_t^2}.
]

## 1. Fix centers and define the pair-state graph

Fix the two full center records
[
r,ar r.
]

For the first center, an admissible ordered pair
[
x=(s,u)
]
produces one two-port walk with ordered physical graph boundary
[
(a_x,b_x)
]
and two physical quotient phases
[

u_1(x),
u_2(x).
]

For the second center, an ordered pair
[
y=(ar s,ar u)
]
produces
[
(a_y,b_y)
]
and
[

u_3(y),
u_4(y).
]

Put an edge
[
xsim y
]
when

1. the ordered graph boundaries agree:
   [
   (a_x,b_x)=(a_y,b_y);
   ]
2. the actual one-character four-word holonomy holds:
   [
   
u_1(x)^{epsilon_1}
   
u_2(x)^{epsilon_2}
   
u_3(y)^{epsilon_3}
   
u_4(y)^{epsilon_4}
   =1;
   ]
3. all clean/support/cross-code conditions are satisfied.

Call this bipartite graph
[
mathcal G_{r,ar r}.
]

The outer-record contribution to the two-port trace at these fixed centers is
exactly a weighted edge sum on (mathcal G_{r,ar r}).

## 2. Forward pair-state degree is at most (nM^{o(1)})

Fix
[
x=(s,u).
]

Then (x) fixes

- the common left boundary root (a=a_x);
- the common right boundary root (b=b_x);
- the required product of the two second-walk quotient phases.

Now choose (ar s).

The second center (ar r) fixes its first source port.  The first target
root of the crossed target chord is the already fixed physical boundary
(a).  Hence the target chord has the form
[
(a,v),
qquad vin A.
]

There are at most (n) possible physical companion roots (v).  For each
target chord, the fixed original exact level (t) has only
[
M^{o(1)}
]
original-record provenance by the fixed-(t) binary-score theorem.

Thus
[
oxed{
#{ar s: a(ar r,ar s)=a}
le
nM^{o(1)}.
}
	ag{1}
]

Once (ar s) is fixed, its quotient phase (
u_3) is fixed.  The
four-word holonomy uniquely prescribes (
u_4).

The right boundary root is already (b).  Checkpoint 33's
fixed-source/fixed-boundary/fixed-quotient-phase theorem then gives only
(O(1)) physical target companions, and the fixed-(t) provenance adds only
(M^{o(1)}) original records.

Therefore
[
oxed{
deg_{mathcal G_{r,ar r}}(x)
le
nM^{o(1)}.
}
	ag{2}
]

## 3. Reverse degree has the same bound

Swap the two walks and reverse the common-boundary word.

The cyclic/reversed checkpoint-33 theorem gives the identical argument with
(r,ar r) interchanged.

Hence
[
oxed{
max_ydeg_{mathcal G_{r,ar r}}(y)
le
nM^{o(1)}.
}
	ag{3}
]

Thus the adjacency operator of the pair-state graph satisfies, by Schur,
[
oxed{
|A(mathcal G_{r,ar r})|_{2	o2}
le
nM^{o(1)}.
}
	ag{4}
]

## 4. True pair-state (ell^2) mass is (J_t^2)

Give an outer pair
[
x=(s,u)
]
the reciprocal-row weight
[
F(x)=m_sm_u,
qquad
m_q=rac1{N_{g(q)}}.
	ag{5}
]

Then, ignoring restrictions only to enlarge the norm,
[
egin{aligned}
|F|_2^2
&=
sum_{s,u}m_s^2m_u^2\
&le
left(sum_qm_q^2ight)^2\
&=
oxed{J_t^2.}
end{aligned}
	ag{6}
]

The same bound holds for the second-walk pair-state weight (G(y)).

Therefore, at fixed centers,
[
egin{aligned}
sum_{xsim y}F(x)G(y)
&le
|A(mathcal G_{r,ar r})|_{2	o2}
|F|_2|G|_2\
&le
oxed{
nM^{o(1)}J_t^2.
}
end{aligned}
	ag{7}
]

## 5. Sum the two center records

The exact center factor in every four-word is
[
m_r^2m_{ar r}^2.
]

Summing all center pairs gives
[
sum_{r,ar r}m_r^2m_{ar r}^2
=
left(sum_rm_r^2ight)^2
=
J_t^2.
	ag{8}
]

Multiplying (7) by (8),
[
oxed{
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)},nJ_t^4.
}
	ag{9}
]

Every endpoint-disjoint, cross-code, exact-lift, first-prime and orientation
restriction only decreases the left side.

## 6. Compare with checkpoint 37

Checkpoint 37 gave
[
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)}A_t^2J_t^3.
]

Hence the best current two-port upper is
[
oxed{
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)}
min{A_t^2J_t^3, nJ_t^4}.
}
	ag{10}
]

The second bound wins precisely when
[
nJ_t<A_t^2.
	ag{11}
]

Since (J_tle A_t), every branch with
[
A_tgg n
]
already has a nontrivial gain, and on C01's surviving
[
A_tge n^{5/3-o(1)}
]
branch the improvement is at least
[
n^{-2/3+o(1)}
]
relative to checkpoint 37.

## 7. Scalar normalization

Replacing (m_q) by the exact C05 scalar vertex mass
[
b_q=n^{-2}m_q
]
again multiplies the degree-eight four-word by (n^{-16}).

Thus
[
oxed{
mathbb E_chi|M_{chi,m sc}|_{HS}^2
ll
M^{o(1)}n^{-15}J_t^4.
}
	ag{12}
]

Equivalently, in normalized variables
[
jmath_t=sum_qb_q^2=n^{-4}J_t,
]
the right side is
[
M^{o(1)},n,jmath_t^4.
]

## 8. Combine with the signed lower amplification

Checkpoint 35 gives
[
mathbb E_chi|M_chi|_{HS}^2
gg
Gamma^2/n^2.
]

Therefore (9) implies
[
oxed{
Gamma_+^2
ll
M^{o(1)}n^3J_t^4.
}
	ag{13}
]

Equivalently,
[
oxed{
mathbb E_chi|mathcal S_chi|^2
le
M^{o(1)}n^2
left(
D_t+n^{3/2}J_t^2
ight).
}
	ag{14}
]

This removes (A_t) completely from the current upper obstruction.

On the jointly selected hard level
[
J_tle D_tn^{-1-delta+o(1)},
]
the remaining second term is explicit:
[
n^{3/2}J_t^2
le
D_t^2,n^{-1/2-2delta+o(1)}
]
inside the parentheses in (14).

## 9. Exact remaining obstruction

The pair-state degree (n) in (2) has a transparent origin:

- after the first walk is fixed, one physical companion root on the second
  walk is still free;
- the holonomy then determines the final outer record up to subpower fibre.

Thus checkpoint 38 reduces the live problem to one free physical-root
parameter.

A further improvement requires one of:

1. an arithmetic theorem showing that this boundary-compatible free root
   cannot occupy (n^{1-o(1)}) values on a high hard-level carrier;
2. a second genuine label already present before positivity which cuts that
   root family;
3. a counterexample showing the (n)-degree is sharp, in which case the
   scalar proof must exploit a different tensor flattening.

## 10. Successor

Stress-test the (n)-degree against the A08 radial exact-carry family and the
new C08 unequal-gap voltage/holonomy classification.

If the (n) pair-state degree is not physically realizable together with the
hard-level row/rainbow conditions, prove the strongest weighted degree bound.

If it is realizable, record the growing obstruction and switch C04 to the
ordinary vertex-mass trace / exact-C4-return route.
