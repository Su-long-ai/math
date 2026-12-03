# C02 checkpoint 14 — dyadic row weights also amplify exact pair-score-shift dispersion

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED weighted transfer for the exact switching frequency \(\tau\). Scalar eighth remains open.

C02's exact pair-score theorem gives, for every prescribed integer switching
frequency
\[
\tau=\Delta T_{\rm outer},
\]
the raw fourth-scale count
\[
\mathcal E_\tau\ll M^{o(1)}n^4.
\]

The same argument used for fixed \(J\) transfers this estimate through the
genuine A01/B09 first-prime average and original reciprocal row weights.

On a dyadic block
\[
N_g\asymp G,\qquad N_h\asymp H,
\]
one exact \(\tau\) contributes only
\[
\boxed{
n^{-4+o(1)}/(GH)
}
\]
to the squared prime-average norm.  Hence any exact \(\tau\)-menu of size
at most \(nGH\,n^{-o(1)}\) is already at the fixed-ratio target.

This directly sharpens the latest A05 statement that every fixed exact outer
shift is locally paid but aggregation over many exact shifts remains open.

## 1. Raw fixed-\(\tau\) fourth-scale count

Write one four-root record as a pair-pair transition
\[
q=(U,V),
\]
with same-sign pair score
\[
T(U)=P(x_1)+P(x_2),\qquad
T(V)=P(y_1)+P(y_2).
\]
The exact scalar level is
\[
D(q)=T(U)-T(V).
\]

For two same-level records \(q_0,q_1\),
\[
\tau
=
T(U_1)-T(U_0)
=
T(V_1)-T(V_0).
\tag{1}
\]

The uniform binary cubic two-sum theorem gives \(M^{o(1)}\) ordered physical
pairs at every prescribed attained pair score.  Therefore, after one base
record \(q_0\) and one exact \(\tau\) are fixed, the target record has only
\[
M^{o(1)}
\]
possibilities.  Summing over at most \(n^4\) bases,
\[
\boxed{
\mathcal E_\tau
:=
\#\{(q_0,q_1):D(q_0)=D(q_1)\ne0,\ \Delta T_{\rm outer}=\tau\}
\ll
M^{o(1)}n^4.
}
\tag{2}
\]

Every endpoint-disjoint, row, first-prime, A02/B03, or genericity
restriction only reduces this positive count.

## 2. Insert the original dyadic row weights

Restrict to a genuine A01 dyadic block
\[
N_g\asymp G,\qquad
N_h\asymp H.
\]
Each retained pair carries
\[
\frac1{N_gN_h}\ll\frac1{GH}.
\]
Hence for one first prime \(p\),
\[
\mathcal F_{p;G,H}(\tau)
\le
\frac1{GH}
\#\{\text{live }p\text{-pairs with exact }\tau\}.
\tag{3}
\]

Now sum in \(p\).  Every physical pair in (2) lies on one common nonzero
exact scalar level \(t\).  A polynomial-height nonzero integer \(t\) has
only \(O_P(1)\) divisors in the fixed-ratio first-prime band.  Therefore
the first-prime supports have bounded overlap:
\[
\boxed{
\sum_p\mathcal F_{p;G,H}(\tau)
\ll
\frac{n^{4+o(1)}}{GH}.
}
\tag{4}
\]

This uses the actual first-prime condition \(p\mid t\); it does not replace
the deterministic prime coloring by an ambient prime sum.

## 3. Prime-average norm

Let
\[
N_{\rm pr}=n^{2-o(1)}
\]
be the usable first-prime count.  The genuine conditional covariance has
the explicit outer factor \(n^{-4}\).  Parseval with bounded prime-support
overlap gives
\[
\begin{aligned}
\|\overline V_{G,H}\|_{2,\tau}^2
&\ll
\frac{n^{-4}}{N_{\rm pr}^2}
\sum_p\mathcal F_{p;G,H}(\tau)\\
&\ll
\boxed{
\frac{n^{-4+o(1)}}{GH}.
}
\end{aligned}
\tag{5}
\]

Thus exact \(J\) and exact \(\tau\) now have the same dyadic weighted
single-frequency scale.

## 4. Menus of size \(nGH\) are paid

For any finite exact shift menu
\[
\mathcal T\subset\mathbb Z,
\]
positivity gives
\[
\|\overline V_{G,H}\|_{2,\mathcal T}^2
\ll
|\mathcal T|
\frac{n^{-4+o(1)}}{GH}.
\tag{6}
\]
The fixed-ratio target is
\[
n^{-3+o(1)}.
\]
Therefore
\[
\boxed{
|\mathcal T|
\le
nGH\,n^{-o(1)}
\quad\Longrightarrow\quad
\|\overline V_{G,H}\|_{2,\mathcal T}^2
\ll
n^{-3+o(1)}.
}
\tag{7}
\]

If a dyadic block contributes
\[
n^{-3+\eta-o(1)},
\]
then it must occupy at least
\[
\boxed{
n^{1+\eta-o(1)}GH
}
\tag{8}
\]
distinct exact switching frequencies.

Checkpoint 09 proves the identical lower support requirement for the
nonzero exact potential difference \(J\).  Hence a surviving block is
simultaneously
\[
\boxed{
J\text{-superbroad and }\tau\text{-superbroad}
}
\tag{9}
\]
at the \(nGH\) scale.

## 5. Direct interface with latest A05 Jacobi cleanup

Main's latest A05 checkpoint proves, for each **fixed exact outer score
shift**
\[
\tau_0=\Delta C_{\mathbb Z},
\]
that the square-neutral quadratic Jacobi exception is paid at the same
\(n^{-1+o(1)}W_p(t)\) scale as the nonexceptional square-root character
blocks.  Its stated remaining obstruction is aggregation over many exact
\(\tau_0\)'s at the physical \(\beta=0\) evaluation.

The \(\tau\) here is exactly that same pair-score switching frequency.
Therefore (7) supplies a quantitative aggregation cutoff:

\[
\boxed{
\text{on a }(G,H)\text{ row block, every exact-}\tau
\text{ menu of size }\le nGH\,n^{-o(1)}
\text{ is already globally paid.}
}
\tag{10}
\]

So the A05 \(\beta=0\) obstruction may be reduced further to the
\(\tau\)-superbroad regime (8).

This does not turn A02's \(L^2(d\beta)\) estimate into point evaluation;
it removes the entire small- and medium-menu exact-shift sector before that
analytic transfer is attempted.

## 6. Current corrected frontier

Main's corrected C01 operator closes
\[
GH\ge n
\]
and leaves only
\[
GH<n.
\]
Inside this live region, a power counterexample must now satisfy
simultaneously:

1. exact \(J\)-support
   \[
   \ge n^{1+\eta-o(1)}GH;
   \]
2. exact \(\tau\)-support
   \[
   \ge n^{1+\eta-o(1)}GH;
   \]
3. cross-canonical-label coherence, since equal full labels are
   divisor-thin and paid;
4. on the canonical C-lane, checkpoint 12/13 further force either
   nonresonant \(J\)-spread or an injective quadratic \(V\)-matching.

The remaining obstruction is therefore broad in at least two independent
exact integer frequencies before any signed phase estimate is used.

## 7. Successor

The next useful theorem should not fix another exact \(\tau\).

A natural target is a **joint assigned-prime square function** in
\[
(\tau,J)
\]
or, on the canonical C2 resonance,
\[
(\tau,V),
\]
which keeps the genuine score-row and exact-carry labels before evaluating
the zero Fourier mode.

Any proof must respect A01's rank-one chirp obstruction: cardinality spread
alone is not cancellation.  Checkpoint 14 only establishes the weighted
menu cutoff and the corrected survivor regime.
