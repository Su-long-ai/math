# Multi-prime / multi-divisor entropy checkpoint: canonical rational-Haar operator closure

**Date:** 2026-12-04  
**Branch:** \`research/multi-prime-entropy-denominator\`  
**Scalar theorem:** OPEN.

This checkpoint records the strongest verified state of the multi-prime
program after synchronizing with the parallel global-secant, incidence, and
spectral branches.

The original proposed goal had two possible exits:

1. prove the actual record-dependent prime-name vectors occupy a short
   effective menu; or
2. show their entropy is directly payable.

The first exit is false on the dense hard branch.  The second is now proved
at operator level, and the selected-name dependence has been removed from
the final observable.

## 1. Prime-name entropy is exactly secant entropy up to subpower ambiguity

For a true row

\[
 d=a+v-b-u,\qquad
 Q=a^2+v^2-b^2-u^2,\qquad
 \rho=Q/d,
\]

and two rows at the same exact nonzero level,

\[
 s
  ={\rho-\rho'\over d-d'}
  ={D\over C},
\]

the unconditional supplier gives globally fixed labels
\(\lambda_j\) and actual distinct primes

\[
 q_j\mid D+\lambda_jC\ne0,\qquad q_j\nmid C.
\]

After reducing \(s=h/z\),

\[
                         q_j\mid h+\lambda_jz,\qquad q_j\nmid z.         \tag{1}
\]

Thus a fixed exact \(s\) admits only \(M^{o(1)}\) actual fixed-\(J\) name
vectors, by divisor counting.  Conversely enough actual names reconstruct
\(s\) exactly by CRT.

Hence

\[
 \boxed{
   \text{actual prime vector}
   \longleftrightarrow
   \text{exact rational secant}
   \quad\text{with }M^{o(1)}\text{ ambiguity}.
 }                                                                      \tag{2}
\]

The same statement holds rowwise for the repeated own-quadratic marks and
\(\rho=Q/d\).

## 2. A short menu is impossible on the hard dense branch

At fixed \(t\), every exact nonvertical affine line in \((d,\rho)\) contains
only \(L=M^{o(1)}\) physical rows.  Therefore one exact secant slope carries
at most

\[
                              L U
\]

ordered edges on a \(U\)-row roster.

A marked corpus of size \(E_*\) consequently occupies at least

\[
                              E_*/(LU)
\]

different exact secants.  On the full hard scale
\(E_*\ge U^2/L\),

\[
 \boxed{
   \#\{\text{occupied secants}\},
   \#\{\text{occupied actual prime vectors}\}
      \ge U/L^2.
 }                                                                      \tag{3}
\]

Thus a subpower menu cannot carry a subpower fraction of the hard positive
mass.  “Given names decode the row/pair” must never again be used as
“there are few names”.

The abstract fixed-\(J\) CRT construction on this branch independently
shows the arithmetic decoder itself permits polynomially many rational
supports.

## 3. Denominator reductions are useful but do not close by themselves

The Newton identity gives

\[
                         \gcd(d,Q)\mid2t.
\]

Writing \(\rho=r/w\) reduced,

\[
                         d=\pm g w,\qquad g\mid2t.
\]

For two rows, the exact secant denominator contains the full asymmetric
prime-power packet of \(w,w'\).  In particular the branch of small secant
denominator is power-small on every hard roster.

Parallel work on \`research/global-secant-code-pricing\` sharpens this to
the directed fresh quotient

\[
 b_{E\to F}={w_F\over\gcd(w_E,w_F)}
\]

and a GCD-spectrum payment of multiplicatively close denominator pairs.
On the surviving hard source both directed fresh quotients are large,
coprime, and their product divides the exact secant denominator.

The parallel incidence branch supplies the sharp obstruction: large
two-sided endpoint denominator packets are incidence-neutral without
higher-record reuse.  They must not be advertised as a two-row ST gain.

Also, quadratic Haar of the primitive denominator distance is only

\[
 [w_Ew_F]
\]

in the rational squareclass group, hence a vertex gauge with trivial cycle
holonomy.  The denominator packet is arithmetic provenance, not an
independent quadratic spectral gain.

## 4. The actual prime code is payable at fourth and all fixed even moments

Assign independent Haar signs to the actual code coordinates.  On a
Haar-surviving \(2k\)-edge closed word, every slot's prime-name equality
classes have even multiplicity.

With \(J\) chosen as a sufficiently large fixed multiple of the exact CRT
threshold, a positive fraction of slots share one common equality pattern.
Edges in one block then share the same \(J_0\)-prime subvector and hence the
same **exact secant**.

Since a fixed exact slope has rooted physical degree \(L\), the closed-word
count is

\[
 \boxed{
   \#\{\text{surviving \(2k\)-words}\}
       \le L U^{k+1}.
 }                                                                      \tag{4}
\]

For a comparable-weight edge kernel \(|a_{EF}|\le A\),

\[
 \boxed{
   \mathbb E
   \|K\|_{S_{2k}}^{2k}
      \le L A^{2k}U^{k+1}.
 }                                                                      \tag{5}
\]

Thus fixed moments already give the random-sign matrix exponent.

This pays the **high entropy** of the code; it does not compress its image.

## 5. The selected code packet can be removed from the final observable

The stronger canonical version starts from the exact reduced secant

\[
                         s=h/z
\]

and the literal rational function

\[
 \boxed{
   \mathcal S_\Lambda(s)
      =\prod_{j=1}^J(s+\lambda_j).
 }                                                                      \tag{6}
\]

Every selected true \(q_j\) is a bank-prime divisor of the \(j\)-th shifted
numerator and is a unit on \(z\).

All bank-prime supports of

- \(z\), and
- the \(J\) shifted numerators \(h+\lambda_jz\)

are pairwise separated by their arithmetic role.  Randomly color the bank
primes by the \(J+1\) roles and retain only edges whose complete bank support
has the correct colors.  Every edge imposes only \(O_J(1)\) color
conditions, so one global coloring retains a constant fraction of the
original nonnegative marked mass.

At a bank prime, every valuation in (6) is bounded by one fixed \(V_*\).
For a \(2k\)-moment choose one fixed finite Haar order

\[
                              m>2kV_*.
\]

Then \(m\)-power Haar survival gives **exact valuation balance**, not merely
balance modulo \(m\).  Every genuine selected prime on a positive edge must
occur in the same shifted factor on a negative edge.  With \(J\ge kJ_0\),
pigeonhole supplies \(J_0\) common true primes against one negative edge;
CRT forces equality of their exact secants.

Therefore the same optimal closed-word count (4) holds for the canonical
observable (6):

\[
 \boxed{
 \mathbb E_{\chi_m}
   \|K_{\chi_m}\|_{S_{2k}}^{2k}
 \le
 L A^{2k}U^{k+1}.
 }                                                                      \tag{7}
\]

Given any fixed \(\epsilon>0\), choose fixed \(k,J,m\) in that order.  Some
single finite-order rational-prime Haar character then satisfies

\[
 \boxed{
   \|K_{\chi_m}\|_{2\to2}
      \le
      L_\epsilon A U^{1/2+\epsilon}.
 }                                                                      \tag{8}
\]

This is the current entropy closure.

## 6. The canonical observable lives on the same B09 transition state

For a genuine B09 transition with

\[
 A=k-j,\quad q=T-S,\quad B=kT-jS,
\]

the associated true moment row \((z,y;x,w)\) has exactly

\[
                         d=A,\qquad Q=B.
\]

Thus

\[
 \rho={B\over A}
      ={p_0+m_0\sigma\over2},
 \qquad \sigma={q\over A}.
\]

For two transitions,

\[
 s
 =
 {p_0-p_0'+m_0\sigma-m_0'\sigma'
  \over2(A-A')}.                                                        \tag{9}
\]

Therefore \(\mathcal S_\Lambda(s)\) is an explicit bounded-degree rational
function of the same genuine B09 transition coordinates.  No surrogate
root or finite-field replacement is used.

This is a lawful coordinate embedding, not yet a native-character identity.

## 7. Guardrails established on this branch

The following shortcuts are now formally excluded.

1. **Decoder \(\not\Rightarrow\) short menu.**
2. **Two-coordinate basepoint inverse sieve \(\not\Rightarrow\) one-coordinate
   secant inverse sieve.**
3. **Large fresh denominator \(\not\Rightarrow\) two-row incidence gain.**
4. **Denominator-only quadratic Haar is a vertex gauge.**
5. **One-anchor rational-squareclass \(S_2\) contraction
   \(\not\Rightarrow S_4\); the two-anchor product class is a surface.**
6. **Selected projector prime \(\not\Rightarrow\) odd squareclass valuation.**
   The canonical theorem avoids this by using finite Haar order exceeding
   the bounded bank valuation.

These are structural, not bookkeeping warnings.

## 8. Exact remaining obligation

The multi-prime / multi-divisor **entropy budget itself is no longer the
open problem**.

What remains is a physical positive-to-signed transfer:

> show that the original positive scalar / B09 source has a nonnegligible
> component in one of the finite-order rational-Haar modes of the canonical
> same-state observable
> \(\mathcal S_\Lambda(s)\), or prove that failure forces an already-paid
> algebraic-slope / connector / shared-carrier branch.

The existing single-full-word rational-Haar theorem cannot simply be cited:
its fan proof uses the special literal checkerboard factorization.  The
parallel spectral branch likewise warns that a rational-prime Haar upper
does not replace the native fixed-prime character without a same-atom
intertwiner.

Thus the next theorem is an **observable-transfer theorem**, not another
prime menu, divisor menu, entropy estimate, or operator upper.

The unrestricted scalar eighth remains OPEN.
