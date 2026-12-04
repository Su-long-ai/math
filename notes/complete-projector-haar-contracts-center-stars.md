# Complete-projector Haar contracts center stars; it does not manufacture the missing two-port coherence

**Branch:** research/global-secant-code-pricing  
**Date:** 2026-12-04  
**Status:** proved exact rooted two-projector fibre and Hilbert-valued
center-star contraction.  This closes a tempting but invalid successor:
the complete-projector Haar which solves global secant pricing cannot by
itself supply the factor \(K\) of centerwise coherence required by the
existing two-port lower.  It is an upper/decoupling mechanism.

Work on one genuine fixed nonzero cubic level.  For a true row \(E\), write
\[
             d_E\ne0,\qquad \rho_E=Q_E/d_E.
\]
For two distinct global labels
\[
             \lambda_0\ne\lambda_1
\]
define the complete projector integers
\[
 N_i(E,F)
 =
 Q_Ed_F-Q_Fd_E
 +\lambda_i d_Ed_F(d_E-d_F),
 \qquad i=0,1.                                                         \tag{1}
\]
Remove the exact zero-projector lines, which are already in the rooted
exact-line ledger.

## 1. Two complete projector values and one source determine the target moment point

Fix a physical source row \(E\), and suppose the exact integers
\[
             N_0(E,F)=A_0,\qquad N_1(E,F)=A_1                         \tag{2}
\]
are prescribed.

Divide by the known nonzero \(d_E\) and put
\[
             M_i=A_i/d_E.
\]
Using
\[
 N_i(E,F)
 =
 d_Ed_F
 \bigl[
  (\rho_E-\rho_F)+\lambda_i(d_E-d_F)
 \bigr],
\]
subtract the two equations:
\[
 {M_1-M_0\over\lambda_1-\lambda_0}
 =
 d_F(d_E-d_F).                                                        \tag{3}
\]

Thus \(d_F\) is a root of the explicit quadratic
\[
 d_F^2-d_Ed_F
 +{M_1-M_0\over\lambda_1-\lambda_0}
 =0.                                                                  \tag{4}
\]
There are at most two rational possibilities for \(d_F\).

For each one, the first projector equation fixes
\[
 \rho_F
 =
 \rho_E+\lambda_0(d_E-d_F)-{M_0\over d_F}.                            \tag{5}
\]

Hence the exact moment point
\[
              (d_F,\rho_F)
\]
has at most two possibilities.

At fixed exact nonzero cubic level, the established rational-ratio terminal
gives only \(L=M^{o(1)}\) physical rows above one exact moment point.
Therefore
\[
\boxed{
 \#\{F:
    N_0(E,F)=A_0,\,
    N_1(E,F)=A_1\}
 \le 2L.
}                                                                     \tag{6}
\]

This theorem uses the complete projector integers themselves.  It requires
neither selected prime names nor a short prime menu.

## 2. Hilbert-valued rational-Haar row contraction

Choose two independent full rational circle-Haar characters
\[
                \eta_0,\eta_1:\mathbf Q^\times\to S^1
\]
and put
\[
 \omega_{\boldsymbol\eta}(E,F)
 =
 \eta_0(N_0(E,F))\eta_1(N_1(E,F)).                                    \tag{7}
\]

Let \(v(E,F)\) be an arbitrary Hilbert-valued coefficient carrying all
other physical data: original row weights, native q-character,
relative voltage, carries, outer records, role labels, and any additional
deterministic unit phases.

Full Haar orthogonality gives
\[
\begin{aligned}
 &\mathbb E_{\boldsymbol\eta}
 \sum_E
 \left\|
   \sum_F
   \omega_{\boldsymbol\eta}(E,F)v(E,F)
 \right\|^2                                                        \\
 &=
 \sum_E
 \sum_{\substack{F,F'\\
  N_0(E,F)=N_0(E,F')\\
  N_1(E,F)=N_1(E,F')}}
 \langle v(E,F),v(E,F')\rangle .
\end{aligned}                                                         \tag{8}
\]

For one fixed \(E\) and one exact pair \((A_0,A_1)\), (6) leaves at most
\(2L\) targets.  Cauchy inside each such cell yields
\[
 \left\|
   \sum_{F:\,(N_0,N_1)=(A_0,A_1)}
   v(E,F)
 \right\|^2
 \le
 2L
 \sum_{F:\,(N_0,N_1)=(A_0,A_1)}
 \|v(E,F)\|^2.
\]
Summing the cells,
\[
\boxed{
 \mathbb E_{\boldsymbol\eta}
 \sum_E
 \left\|
   \sum_F
   \omega_{\boldsymbol\eta}(E,F)v(E,F)
 \right\|^2
 \le
 2L\sum_{E,F}\|v(E,F)\|^2.
}                                                                     \tag{9}
\]

This is dimension-free and uses the genuine physical row as the center
coordinate.  No dyadic equality of the \(v(E,F)\)'s is needed.

## 3. Exact comparison with the heavy-strip amplification threshold

On a homogeneous canonical \(K\)-leaf book, write the already-legal
native-mode pair amplitudes as
\[
                a_{rs},\qquad r\ne s,
\]
and
\[
                Q=\sum_{r\ne s}|a_{rs}|^2.
\]

The existing two-port lower first needs the centerwise off-diagonal
quantity
\[
 \mathcal C
 =
 \sum_r
 \left|\sum_{s\ne r}a_{rs}\right|^2-Q.                                \tag{10}
\]
Without another phase, global Cauchy only gives a useful positive lower
when a scalar mode satisfies
\[
                |S|^2>KQ.                                             \tag{11}
\]

Insert instead the complete-projector Haar phases (7).  Equation (9)
implies
\[
\boxed{
 \mathbb E_{\boldsymbol\eta}
 \sum_r
 \left|
   \sum_{s\ne r}
   a_{rs}\omega_{\boldsymbol\eta}(r,s)
 \right|^2
 \le
 LQ.
}                                                                     \tag{12}
\]

Thus the projector Haar family has exactly the opposite analytic role from
the missing amplification: averaged over its genuine characters it reduces
the center-star energy from the worst possible \(KQ\) scale to the diagonal
\(M^{o(1)}Q\) scale.

In particular one cannot argue

\[
\text{broad secant/projector code}
\Longrightarrow
\text{a projector character with }K\text{-fold center coherence}.
\]

The complete-projector theorem is a **contraction**, not a source of
positive two-port coherence.

## 4. Compatibility with the simultaneous good-mode theorem

The separate note
heavy-strip-positive-lower-survives-secant-haar.md proves that the
q-native positive pair source can be refined by complete-projector Haar and
that one common Haar tuple simultaneously has

1. nonprincipal pair-\(\ell^2\) spectral mass \(\gg Q\);
2. near-square-root global operator norm.

There is no contradiction with (12).  A mode at pair-\(\ell^2\) scale
does not need a center star of size \(KQ\).  The Fourier-matrix sharpness
model from C01 already shows that these two facts can coexist.

Therefore the remaining factor \(K\) cannot be recovered merely by choosing
the projector Haar character more carefully.

## 5. Consequence for the original global-pricing task

The global prime/secant pricing problem is now exhausted in both directions:

* exact secant/name atoms have the correct original-weight entropy bound;
* complete-projector Haar gives near-square-root global operator scale;
* the same Haar family is compatible with the genuine native
  nonprincipal pair source;
* two complete projectors already contract every center star to
  \(M^{o(1)}\) times its diagonal pair energy.

So no further prime-menu, secant-menu, valuation, or projector-count
argument can be the missing positive lower.

The correct successor is a **one-state arithmetic inverse before the
principal square is formed**.  C01 has already reduced that inverse to two
physical alternatives:

1. an exact integer score core of size \(K^{1-o(1)}\) and
   \(K^{o(1)}\) doubling / \(K^{3-o(1)}\) exact score energy;
2. one popular native shift carrying polynomially many pairwise
   root-disjoint literal carries in a single genuine physical word-label
   cell.

Any further progress on this branch should pay one of those structures,
or show that it forces entry into an already-typed voltage/holonomy
operator.

**Global prime/secant code pricing: CLOSED.**  
**Projector-Haar center-coherence shortcut: CLOSED AS A NO-GO.**  
**Scalar eighth: OPEN on the one-state arithmetic successor.**
