# C02 checkpoint — current positive amplification denominators are sharp

Issue: #23
Branch: research/c02-projected-fiber-energy
Status: PROVED refinement + abstract sharpness/no-go.

The current joint-collision lower chain loses two factors of order n^2:
(1) record covariance -> Cartesian wedges;
(2) weighted walks -> common-boundary pairs.

This note identifies the exact first denominator and shows that neither loss can be improved from the presently retained positive loads A_t, B_t, J_t, D_t alone.

## 1. Exact first denominator

Use C04 checkpoint 12 notation. Put
C_g=C_g(t),
d_g=sum_{h!=g} A_{g,h}/(N_g N_h),
and D_t=sum_g d_g.

For a center record r in row g let L(r) be its reciprocal-row neighbor load. Then
sum_{r in R_g(t)} L(r)=N_g d_g.

Before using C_g <= M^{o(1)} N_g, Cauchy gives

(1/N_g^2) sum_r L(r)^2 >= d_g^2/C_g.

Hence the exact Cartesian wedge mass satisfies

P >= sum_g d_g^2/C_g >= D_t^2/M_t,

where

M_t := sum_g C_g(t)

is the actual number of fixed-level records.

C04's published P >= M^{-o(1)} D_t^2/n^2 follows only after
M_t <= M^{o(1)} sum_g N_g <= M^{o(1)} n^2.

Thus M_t, not n^2 intrinsically, is the exact first positive denominator.

## 2. A_t and J_t do not upper-bound M_t

Recall

A_t=sum_g C_g/N_g,
J_t=sum_g C_g/N_g^2.

Cauchy gives

A_t^2 <= M_t J_t,

hence

M_t >= A_t^2/J_t.

This is a lower bound for the denominator, the wrong direction for strengthening the wedge lower bound. The hard-level upper J_t <= D_t n^{-1-delta+o(1)} therefore cannot replace M_t<=n^2 by a smaller denominator.

Likewise B_t contains endpoint-incidence information but does not upper-bound the number of records: spreading records more evenly over physical roots makes B_t smaller while leaving M_t unchanged.

## 3. Sharp row model

Take an abstract fixed-level row model with

R=n^{1+delta}

active rows, each of population

N=n^{1-delta},

so RN=n^2.

Put C_g=N in every active row, and make all cross-row record pairs admissible and endpoint-disjoint at the row-incidence level.

Then

A_t=R=n^{1+delta},
J_t=R/N=n^{2delta},
D_t asymp R^2=n^{2+2delta}.

For every center record, the reciprocal-row neighbor load is L(r) asymp R, independent of r. Therefore every within-row Cauchy inequality above is sharp and

P asymp R^3/N = R^4/(RN) = D_t^2/n^2.

The model also satisfies the qualitative hard-level scales while J_t=n^{2delta} is much smaller than the permitted hard-level upper D_t n^{-1-delta}=n^{1+delta}. Thus a small J_t does not force a stronger Cartesian lower bound.

## 4. Minimal rooted load is compatible with first-step sharpness

Distribute the four endpoints of weighted records as evenly as possible over n abstract physical-root buckets. Since sum_x A_x(t) asymp A_t, Cauchy permits

B_t asymp A_t^2/n = n^{1+2delta},

well below the hard-level allowance

B_t <= D_t n^{-delta}=n^{2+delta}.

Hence near-minimal shared-root load is compatible with equality in the first positive amplification step.

## 5. Second n^2 boundary denominator is independently sharp

After the first amplification let total weighted two-port walk mass be P. If walk mass is uniformly distributed among all n^2 ordered boundary buckets, then

M_{a,b}=P/n^2,

and therefore

sum_{a,b} M_{a,b}^2 = P^2/n^2.

So the boundary Cauchy inequality is exact. This diffuse boundary regime is compatible with a small B_t; in fact small shared-root load pushes root mass toward uniformity.

Thus the paid shared-root theorem cannot improve this denominator by positivity alone.

## 6. Consequence for the joint-collision lower

Combining the two sharp positive steps gives

Theta asymp (1/n^2)(D_t^2/n^2)^2 = D_t^4/n^6

at the abstract scale.

A further uniform distribution over p(p-1) asymp n^4 physical joint labels (H,nu) gives

E_{H,nu} asymp Theta^2/n^4 = D_t^8 n^{-16},

exactly the present C08 lower scale.

Hence none of the positive denominators
- fixed-level record count,
- ordered graph boundary pair,
- joint physical label count
can be improved merely by reusing the known A_t,B_t,J_t,D_t budgets.

## 7. What new information is required

Any improvement must correlate variables before one of the positive uniformizations above.

The exact operator identity

K_{xi,chi}=X_{xi,chi} D Y_{xi,chi}

does precisely that.

C08 checkpoint 21 controls one port's frequency-averaged S4 norm. The remaining quantity is the same-frequency product

(1/(p(p-1))) sum_{xi,chi}
||X_{xi,chi}||_{S4}^4 ||Y_{xi,chi}||_{S4}^4.

The next arithmetic object is therefore not another positive load. It is the second frequency moment of a one-port S4 trace, equivalently a joint collision of two one-port four-edge words.

That expansion contains two companions at a common boundary and is not identical to the already-proved single-target C08 voltage/holonomy fibre. It needs its own two-companion codegree/curve theorem.

## 8. Verdict

PROVED refinement:
P >= D_t^2/M_t.

NO-GO:
Current A/B/J/D information cannot force M_t=o(n^2) or improve the uniform n^2 boundary denominator.

SHARPNESS:
There is an abstract row/boundary model matching current hard-level scales and saturating
P asymp D_t^2/n^2,
Theta asymp D_t^4/n^6.

NEXT:
Attack the same-(xi,chi) product directly; do not spend another pass on positive common-boundary pigeonholing.
