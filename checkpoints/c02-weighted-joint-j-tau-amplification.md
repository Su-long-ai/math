# C02 checkpoint 19 — joint \((J,\tau)\) slices gain \(n^{-2}\) in the true dyadic prime average

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED weighted joint-frequency transfer. Scalar eighth remains open.

Checkpoint 18 proves the raw physical theorem

\[
\boxed{
\mathcal E(J_0,\tau_0)
\ll
M^{o(1)}n^3
\qquad(J_0\ne0).
}
\tag{1}
\]

This is one full power stronger than the separate fixed-\(J\) and fixed-\(\tau\)
bounds, each of which is \(M^{o(1)}n^4\).

Because the proof is a positive physical count and every pair lies on one
common nonzero exact scalar level, it transfers through the genuine
first-prime average exactly as the earlier single-frequency checkpoints do.

On a dyadic original-row block

\[
N_g\asymp G,\qquad N_h\asymp H,
\]

one prescribed joint cell satisfies

\[
\boxed{
\|\overline V_{G,H}\|_{2,(J_0,\tau_0)}^2
\ll
\frac{n^{-5+o(1)}}{GH}.
}
\tag{2}
\]

Therefore every exact joint menu of size at most

\[
\boxed{
n^2GH\,n^{-o(1)}
}
\tag{3}
\]

is already at the fixed-ratio target \(n^{-3+o(1)}\).

A dyadic block contributing \(n^{-3+\eta-o(1)}\) must consequently occupy at
least

\[
\boxed{
n^{2+\eta-o(1)}GH
}
\tag{4}
\]

distinct exact joint \((J,\tau)\)-cells.

This is the first weighted cutoff that sees the two exact integer frequencies
simultaneously rather than as unrelated broad marginals.

## 1. Genuine dyadic weight

For one usable first prime \(p\), define the live weighted joint slice

\[
\mathcal F_{p;G,H}(J_0,\tau_0)
=
\sum_{\substack{(q_0,q_1)\ {\rm live}\\
J(q_0,q_1)=J_0\\
\tau(q_0,q_1)=\tau_0\\
N_{g(q_0)}\asymp G\\
N_{g(q_1)}\asymp H}}
\frac1{N_{g(q_0)}N_{g(q_1)}}.
\tag{5}
\]

Every summand obeys

\[
\frac1{N_{g(q_0)}N_{g(q_1)}}
\ll
\frac1{GH}.
\]

Hence

\[
\mathcal F_{p;G,H}(J_0,\tau_0)
\le
\frac1{GH}
\#
\{\text{live physical }p\text{-pairs in the joint cell}\}.
\tag{6}
\]

No crossed-row population is substituted for the original rows.

## 2. Sum over first primes without duplicating the physical count

Every pair counted in checkpoint 18 has one common exact scalar level

\[
t=D(q_0)=D(q_1)\ne0.
\]

A polynomial-height nonzero integer \(t\) has only \(O_P(1)\) prime divisors
inside the fixed-ratio first-prime band.

Therefore one unmarked physical pair from (1) is present in only \(O_P(1)\)
first-prime slices.  Summing (6),

\[
\begin{aligned}
\sum_p
\mathcal F_{p;G,H}(J_0,\tau_0)
&\ll
\frac1{GH}
\mathcal E(J_0,\tau_0)\\
&\ll
\boxed{
\frac{n^{3+o(1)}}{GH}.
}
\end{aligned}
\tag{7}
\]

This is precisely where the joint Cartesian saving from checkpoint 18
survives the real prime selection.

## 3. Prime-average norm

Let

\[
N_{\rm pr}=n^{2-o(1)}
\]

be the usable fixed-ratio first-prime count, and let the genuine conditional
covariance use the same outer \(n^{-4}\) normalization as in checkpoints 08,
09, and 14.

Bounded prime-support overlap / Parseval gives

\[
\|\overline V_{G,H}\|_{2,(J_0,\tau_0)}^2
\ll
\frac{n^{-4}}{N_{\rm pr}^2}
\sum_p
\mathcal F_{p;G,H}(J_0,\tau_0).
\tag{8}
\]

Using (7),

\[
\boxed{
\|\overline V_{G,H}\|_{2,(J_0,\tau_0)}^2
\ll
\frac{n^{-5+o(1)}}{GH}.
}
\tag{9}
\]

This is one full \(n^{-1+o(1)}\) gain over either one-frequency estimate

\[
\frac{n^{-4+o(1)}}{GH}.
\]

## 4. Joint menus up to \(n^2GH\) are paid

For a finite exact joint menu

\[
\mathcal M
\subset
\{(J,\tau):J\ne0\},
\]

positivity gives

\[
\|\overline V_{G,H}\|_{2,\mathcal M}^2
\ll
|\mathcal M|
\frac{n^{-5+o(1)}}{GH}.
\tag{10}
\]

The fixed-ratio target is

\[
n^{-3+o(1)}.
\]

Thus

\[
\boxed{
|\mathcal M|
\le
n^2GH\,n^{-o(1)}
\Longrightarrow
\|\overline V_{G,H}\|_{2,\mathcal M}^2
\ll
n^{-3+o(1)}.
}
\tag{11}
\]

If the block contributes

\[
n^{-3+\eta-o(1)},
\]

then

\[
\boxed{
|\operatorname{supp}(J,\tau)|
\ge
n^{2+\eta-o(1)}GH.
}
\tag{12}
\]

This is a genuine lower bound for the **joint support**, not merely the
product of two marginal support lower bounds.

## 5. Comparison with the one-frequency thresholds

The previous dyadic checkpoints give

\[
|\operatorname{supp}J|
\ge
n^{1+\eta-o(1)}GH
\tag{13}
\]

and

\[
|\operatorname{supp}\tau|
\ge
n^{1+\eta-o(1)}GH.
\tag{14}
\]

Those statements do not imply (12): two broad marginals could in principle
be concentrated on a much smaller graph inside their Cartesian product.

Checkpoint 19 rules out that possibility at the weighted target scale.
The survivor must be broad in the actual two-dimensional exact-frequency
plane.

## 6. Anchored B03/C04 charging consequence

Inside C04's legitimate fixed-anchor incidence graph, one rooted B03 state
has at most four physical records.

Hence one ordered pair of rooted states has at most

\[
4\cdot4=16
\]

ordered physical record-pair realizations.

Every such realization carries exactly one pair of exact labels

\[
(J,\tau).
\]

Therefore one fixed ordered anchored state-pair supports at most

\[
\boxed{16}
\tag{15}
\]

joint \((J,\tau)\)-cells.

This observation is safe:

- \(J\) and \(\tau\) are attached **after** the coarse rooted states and
  physical realizations exist;
- they are not inserted into the common C04 state;
- no projected defect is over-refined away.

Combining (12) and (15), every \(n^\eta\)-supercritical dyadic block that is
charged to the rooted C04 representation must involve at least

\[
\boxed{
n^{2+\eta-o(1)}GH
}
\tag{16}
\]

distinct ordered anchored state-pairs, up to the harmless factor \(16\).

This is one full factor \(n\) stronger than the state-pair lower bound
obtained from fixed \(J\) alone.

## 7. Current successor

The C01 live small-row region has

\[
G\ge H,\qquad G^2H<n^{2+o(1)}
\]

(or the sharper corrected box in the current main frontier).

Checkpoint 19 converts any supercritical block there into a requirement for
\(n^{2+\eta}GH\) distinct anchored state-pairs.

The next high-value question is now a pure capacity/energy problem:

> Can the rooted B03/C04 incidence graph in one genuine \((p,t,G,H)\) block
> support \(n^{2+\eta}GH\) distinct ordered state-pairs with nonnegligible
> row-normalized rectangle mass?

The available structural inputs are:

1. rooted state support \(\le4\);
2. two distinct nonparallel full labels have at most four common physical
   records;
3. parallel distinct normalized labels have no common record;
4. low rooted codegree is already globally chargeable;
5. A05 supplies bounded-length fully-rainbow physical cycles in a
   supercritical genuine cell.

The useful next theorem should compare the lower bound (16) directly with
the total rooted-state-pair capacity or with the weighted rectangle mass
\(Q\).  Returning to separate fixed-\(J\) or fixed-\(\tau\) estimates is now
strictly weaker.

No scalar-eighth closure is claimed.
