# C02 checkpoint — average-degree core reaches the full D/A scale

Issue: #23
Branch: research/c02-projected-fiber-energy
Status: PROVED sharpening of the high-degree core reduction.

The previous core checkpoint used the convenient threshold n^{1+delta/2}. The weighted covariance graph supports the stronger standard degeneracy-core statement:

one may retain a fixed fraction of D_t while forcing minimum weighted degree comparable to D_t/A_t itself.

This is the natural scale and should replace the weaker threshold in subsequent concentrated-branch arguments.

## 1. Weighted graph convention

At the selected exact level t, give every record q weight

m_q=1/N_{g(q)}.

Let q~s denote a live endpoint-disjoint different-row covariance pair.

Define

d_U(q)=sum_{s in U: s~q} m_s

inside a current vertex set U.

For the full graph,

A=sum_q m_q,
D=sum_q m_q d(q).

This is the ordered edge-mass convention.

## 2. Weighted degeneracy pruning

Set

lambda = D/(4A).

Start with U equal to all active records.

While there exists q in U with

d_U(q)<lambda,

delete q.

When q is deleted, the unordered edge mass removed at that moment is

m_q d_U(q)<lambda m_q.

Each physical edge is removed exactly once in this deletion accounting.

Therefore the total unordered edge mass removed is at most

lambda sum_deleted m_q
<=
lambda A
=
D/4.

Since D is twice the unordered edge mass, the original unordered mass is D/2.

Hence at least D/4 unordered edge mass survives.

Equivalently the induced surviving core H satisfies

boxed:
D_H >= D/2

in ordered convention, up to an irrelevant absolute constant.

By construction every surviving q obeys

boxed:
d_H(q) >= lambda = D/(4A).

No iteration/subpower loss is needed.

## 3. Hard-level consequence

C08 gives

D >= n^{1+delta-o(1)} A.

Hence

boxed:
d_H(q) >= n^{1+delta-o(1)}

for every q in the core.

This improves the previous n^{1+delta/2} minimum-degree threshold to the full hard average-degree scale.

Also A_H<=A and D_H asymp D, so

D_H >= n^{1+delta-o(1)} A_H

and the fixed-level hard inverse survives unchanged.

## 4. B-concentrated rooted mass with the sharper core

Define

A_x^H=sum_{q in H, x in V(q)}m_q,
B_H=sum_x(A_x^H)^2.

If

B_H >= n^epsilon D_H/n,

then exactly as before some physical root x has

A_x^H
>=
c B_H/A_H
>=
n^{epsilon+delta-o(1)}.

Now every q in that rooted family has degree at least D/(4A), so the endpoint-disjoint edge mass incident to the rooted family is

E_x
=
sum_{q in H, x in V(q)}m_q d_H(q)

>=
(D/(4A)) A_x^H.

Thus

boxed:
E_x
>=
n^{1+epsilon+2delta-o(1)}.

This improves the previous exponent 1+epsilon+3delta/2.

## 5. Rooted two-port wedge mass

Let Q_x be the core center records containing x.

The fixed-root exact-t theorem gives

#Q_x <= n M^{o(1)}.

After same-code deletion and a balanced two-port neighbor split, one center q contributes M^{-o(1)}m_q^2d_H(q)^2 to rooted two-port walk mass.

Therefore

P_x
>=
M^{-o(1)}
sum_{q in Q_x}m_q^2d_H(q)^2

>=
M^{-o(1)}
E_x^2/#Q_x.

Using Section 4,

boxed:
P_x
>=
n^{1+2epsilon+4delta-o(1)}.

Again no ordered boundary pair has been pigeonholed.

## 6. Conflict-pair diagnostic

Let eta_s be the total rooted-edge weight landing at an outer record s:

eta_s
=
m_s
sum_{q in Q_x, q~s}m_q.

Then

sum_s eta_s=E_x.

Also

eta_s <= A_x^H m_s.

The weighted mass of pairs of rooted edges whose outer records share some physical root is at most

sum_y
( sum_{s:y in V(s)}eta_s )^2

<=
(A_x^H)^2 B_H.

Hence the conflict fraction among pairs of rooted edges is bounded by

boxed:
Conf/E_x^2
<=
B_H / lambda^2,

where lambda=D/(4A).

Indeed E_x>=lambda A_x^H.

This ratio is the exact diagnostic for whether B-concentration itself still allows root-private rooted two-port pairs.

Using only the hard-level bounds,

B_H/lambda^2
<=
M^{o(1)}
B_H A^2/D^2.

The global shared-root lightness B_H<=B<=D n^{-delta+o(1)} gives

Conf/E_x^2
<=
M^{o(1)}
(A^2/D) n^{-delta}.

Since D<=A^2, the factor A^2/D may still be polynomial. Thus existing positive budgets do not uniformly make the conflict ratio small.

This identifies the precise remaining B-branch obstruction:
the density parameter

rho = D/A^2.

Root-private extraction from the heavy-root star is automatic once

rho >> n^{-delta/2+o(1)},

but can fail in the sparse-density end of the hard interval.

## 7. Density subbranch

Write

rho=D/A^2.

Then

lambda = rho A/4,

and the conflict ratio becomes

Conf/E_x^2
<=
M^{o(1)} /(rho n^delta).

Therefore:

boxed:
if rho >= n^{-delta+eta}
for some fixed eta>0,
then the rooted heavy-star edge pairs are root-private up to
n^{-eta+o(1)} conflict.

In that dense subbranch one obtains the full rooted two-port mass P_x on a root-private carrier at constant/subpower loss.

The only B-concentrated branch not automatically root-private is

boxed:
rho <= n^{-delta+o(1)}.

Using the hard relation D>=n^{1+delta}A, this sparse-density branch forces

A >= n^{1+2delta-o(1)}.

So failure of root-private extraction pushes the fixed-level row-normalized mass even higher.

## 8. Successor

Use the sharpened core from now on.

B concentration now splits into:
1. rho >= n^{-delta+eta}: heavy-root carrier is root-private at polynomial density; feed directly to B03/C02 exact-code/voltage machinery.
2. rho <= n^{-delta+o(1)}: A_t >= n^{1+2delta-o(1)}; exploit the extra row-mass exponent in the row-level signed-coherence route.

This is a genuine quantitative reduction, not merely a cleaner threshold.

No global STATUS/HANDOFF edit is made.
