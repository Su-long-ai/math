# Large fresh secant-denominator packets are incidence-neutral without reuse

**Branch:** `research/incidence-closure-no-prime-menu`  
**Status:** exact abstract extremal model for the current interface. It is not a cubic counterexample. The unrestricted scalar eighth remains **OPEN**.

Parallel secant-pricing work has now strengthened the residual arithmetic substantially: after paid branches are removed, the reduced exact secant denominator contains two large, disjoint physical divisor packets, one fresh from each orientation of the two true rows. It is tempting to treat this as the missing incidence gain.

This note records why that inference is invalid without an additional physical reuse theorem.

## 1. A rational point model with two endpoint packets on every secant

Fix (U) distinct primes
[
 p_1,dots,p_U
]
of polynomial size. Choose integers (A_i), each coprime to (p_i), and put
[
 z_i=(d_i,ho_i)=left(p_i,{A_iover p_i}ight).          	ag{1}
]
For (i
e j), the exact secant slope is
[
 s_{ij}
 =
 {A_i/p_i-A_j/p_jover p_i-p_j}
 =
 {A_ip_j-A_jp_iover p_ip_j(p_i-p_j)}.                    	ag{2}
]
Modulo (p_i), the numerator is (A_ip_j
e0); modulo (p_j), it is
(-A_jp_i
e0). Hence neither endpoint prime cancels in the reduced fraction:
[
 oxed{p_ip_jmidoperatorname{den}(s_{ij}).}              	ag{3}
]
The two factors are disjoint and are attached separately to the two endpoint denominators.

This is exactly the arithmetic shape supplied by the bidirectional fresh-radical reduction, only in a stripped abstract moment-plane model.

## 2. The points can simultaneously be put in general secant position

The (A_i) may be chosen recursively so that no three points (1) are collinear.

Suppose (z_1,dots,z_{k-1}) have been chosen. For every pair (i,j<k), collinearity of (z_i,z_j,z_k) is one affine linear equation in the unknown ordinate
[
 ho_k=A_k/p_k.
]
Thus it forbids at most one value of (A_k). Also forbid (A_kequiv0pmod{p_k}). There are only (O(k^2)) forbidden integer values, so an allowed (A_k) exists in an interval of length (O(k^2)). Therefore all coordinates retain polynomial height.

Consequently every exact secant line contains exactly its defining two points:
[
 k_ell=2,                                                  	ag{4}
]
while the number of represented secants is
[
 inom U2asymp U^2.                                      	ag{5}
]

If desired, the same finite-avoidance construction can be strengthened for any fixed degree bound (D): choose successive ordinates outside the finitely many specializations of the degree-(le D) algebraic carriers determined by bounded subsets of the preceding points. Thus the model may also be made curve-poor for any fixed carrier complexity. Only the line case is needed for the conclusion below.

## 3. Incidence remains sharp despite the two large packets

For the point set (Z={z_i}) and its exact secant set (mathcal L),
[
 I(Z,mathcal L)=2|mathcal L|asymp U^2.                  	ag{6}
]
The Szemerédi--Trotter upper
[
 I(Z,mathcal L)
 ll
 |Z|^{2/3}|mathcal L|^{2/3}+|Z|+|mathcal L|
]
is exactly of order (U^2), because the terminal (|mathcal L|) term is already (U^2).

Equation (3) has not changed the geometry. In fact the large pairwise denominator is generic information: it distinguishes the thin secants rather than forcing them to coalesce.

Therefore no theorem whose only additional hypothesis is

> every surviving secant denominator contains two large disjoint endpoint divisor packets

can improve the two-row incidence scale.

This is a logical interface obstruction, not a claim that arbitrary points (1) arise from the cubic physical row map.

## 4. What the fresh packets can still do

The packets become useful as soon as an independent physical mechanism forces **reuse**. For example:

- many edges sharing the same fresh factor;
- one factor appearing on two algebraically independent coordinates at the same measuring prime;
- a multi-record cycle whose exact resultant is divisible by the packets from several edges;
- a bounded-degree exact carrier whose coefficient/resultant inherits the packet.

In each case the packet is no longer merely an endpoint denominator. It becomes a divisor of one common bounded-height integer attached to many records, at which point divisor counting, inverse sieve, or the existing cross-prime rich-carrier theorem can produce a fixed-power saving.

The current hollow-(K_4) bank-first branch is promising precisely because one native prime acts on all twelve unchanged roots and several independent B09/Cayley labels. That is qualitatively different from (1)--(6).

## 5. Incidence-closure consequence

After absorbing the current parallel reductions, the residual incidence problem should be stated as:

> force a common bounded-complexity integer/geometric object to inherit the fresh denominator packets of polynomially many original records.

Do not state it as:

> prove the surviving secants have large denominators.

The latter is now known and, by the model above, is incidence-neutral.

**Main scalar theorem remains OPEN.**
