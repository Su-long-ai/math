# Connected degree-nine cubic cuts: coefficient-colour payments

**Conditional partial avoidance, not a scalar eighth-moment bound.**
This treats a class-three supplied divisor with four geometrically
connected degree-nine head fibres, at the critical height
\(M=n^{2+o(1)}\) and fixed excess \(\delta>1/12\).
The degree-nine fibres are the first next stratum in
[the true quadric colours checkpoint](https://github.com/Su-long-ai/math/blob/3b8e0657/checkpoints/original-quadric-anchor-colours.md).
We pay the usable disjoint coefficient minors of §2 and the specified
dense degenerate forms of §§3–5. Degenerate support patterns (in
particular a fully multi-affine cubic with arbitrary lower terms),
disconnected ninth-degree heads, and general higher-divisor cases
are not covered. No supplied polynomial follows from the excess.

Use the positive monotone integer coordinates with
\(g(x)=x^3+\kappa x\), original true scores \(h\), \(r_h\) and
\(T=\sum_h r_h^2\). A fixed signed version of §§1–5 uses the same
actual divisor caps and properly signed raw colours as the cited
quadric proof. The reciprocal calculation at the end is stated
only on the positive tail.

## 1. Genuine stock and palette bookkeeping

A degree-nine connected ternary fibre on a class-three divisor
whose head has positive-degree movable part has no fixed
infinity component: \(3(3-v_i)=9\), so \(v_i=0\).
It is the cut by the actual specialized ternary cubic polynomial,
as a section modulo its own true score cubic. At nonexceptional
actual anchors a rich curve determines this section up to scalar.
We fix a normalization by a nonzero leading coefficient and a
representative modulo the score cubic by killing one pure cubic
monomial; the indicated monomial must be in the remaining slots.
The permissible pure-cubic gauge can change some linear and constant
terms (the score has lower terms), but not mixed cubic or any
quadratic coefficients. Fix the same gauge in two heads whenever
using their linear or constant coefficients jointly. All true
surfaces, curves and head identities have the same actual scores.

Select one original \(r_h\)-dyad \(R\) retaining substantial true marks,
with \(R\ge T/(Ln^4)\), \(R\le Ln^2\), \(Q\le Q_0=LT/R^2\).
Here \(L=n^{o(1)}\) allows the usual sufficiently small fixed powers
when proving a power-saving contradiction. After each restriction
reselect one actual rich ternary curve per distinct true \(K\)
in the chosen head. The usual polynomial chart and packing give
\[
 Nrs\gtrsim \frac{T}{LR},\quad Nr\le n^3,\quad
 s\gtrsim \frac{T}{LRn^3},\quad r\le Lr_*,\quad r_*=M^{1/9}.
 \tag{1}
\]
The bound for \(r\) uses the genuine curve's
\(O(M^{1/9}\log^{O(1)}M)\) affine integer-point bound. Put
\(J=n^\epsilon(1+r_*n^6/(TR))\), with fixed small \(\epsilon>0\).
A single-valued **constant** label read from the specialized ternary
coefficients has a retained palette of at most \(LJ\) values by
the second crossing. If the read instead uses a guess from a
palette of at most \(P\) values, the palette can be refined to
\(LP^2J\) classes whenever one specialized coefficient is a
nonconstant affine function \(a_h x+b_h\) of the genuine head
root. To check this, give each \(K\) at most \(P\) copies in the
guessed class graphs and use the coefficient-plane curve
\(K=h-g((t-b_h)/a_h)\), as in the simple-curve colour rule of
the cited checkpoint. Its \(a_h,b_h\) may vary arbitrarily and
different \(h\)'s still give distinct physical graphs (compare
the cubic, quadratic and constant coefficients). Two marked
points with distinct \(K\) give the true binary difference
codegree; within any curve \(K\) is distinct for the chosen
true marks. The resulting bound has linear terms \(PN+Q_0\)
and main term \((PN)^{2/3}(Q_0^2/C)^{1/3}\) when retaining a
dyad of \(C\) classes. Compare
\(Ns^3/Q_0^2\gtrsim TR/(L r_* n^6)\) from (1).
In the applications here \(PN\ll Ns/L\); the single-valued rule
without a drifting coefficient uses the usual repeated-chart
correction as before.

We also use a fixed-shape **four-edge** comparison. Suppose a
specialized actual ternary vector yields a point with three
entries \((K,Z,W)\), and for each actual \(h\) and class the
relation on its true head is
\[
            (K,Z,W)=(h-g(x), B+u x,\ \Gamma+d x^2+e x),\quad ud\ne0.
 \tag{2}
\]
Here \((u,d,e)\) are constant in the class and \(B,\Gamma\)
may vary arbitrarily per level. The point coordinates may be
defined using the class, so a given \(K\) may recur across
classes; there are still at most \(N\) right vertices in each.
Use the [four-edge lemma, §4](https://github.com/Su-long-ai/math/blob/3b8e0657/checkpoints/original-quadric-anchor-colours.md#4-dense-equal-products-a-translated-cubic-and-a-four-edge-count):
the actual edge colours \(x\) determine the other endpoint and
are proper, and the displacement in (2) is an invertible linear
transform of \((x,x^2,x^3)\). For \(C\) retained classes it gives
\[
       Ns\lesssim L(Q_0+CN+N^{1/2}Q_0^{3/4}C^{1/4}).                \tag{3}
\]
When \(C\lesssim LJ^e\), the main term would require
\[
  \frac{N^2s^4}{Q_0^3}\lesssim LJ^e,\qquad
  \frac{N^2s^4}{Q_0^3}\gtrsim\frac{TR^2}{Lr_*^2 n^6}.
\]
For the part \(J^e\) that comes from \(r_*n^6/(TR)\), their
ratio is at least \(T^{2e+3}/(Lr_*^{e+2}n^{10e+14})\), by the
same lower bound on \(R\). For \(e\le11\) this is a fixed
power above one when \(\delta>1/12\): the worst endpoint has
exponent \(25\delta-17/9>0\). The floored part of \(J\) is
easier. The linear term \(NJ^{11}\) is also smaller than
\(Ns\) here. In fact write \(T=n^{5+\delta_T}\),
\(R=n^{1+\delta_T+u+o(1)}\) with \(u\ge-o(1)\);
then \(s\ge n^{1-u-o(1)}\) and the unfloored part of
\(J^{11}/s\) is at most
\(n^{13/9-22\delta_T-10u+O(\epsilon)+o(1)}\).
All these comparisons use the same dyad.

## 2. Direct shared cubic and quadratic coefficient pivots

Take distinct \(i,\ell,j,k\). Normalize by a nonzero cubic
coefficient in the shared pair \((x_j,x_k)\) surviving reduction
by the true score, killing a different shared pure cube.
For two monomials \(M,N\) of degree two in \((x_j,x_k)\), let
\(a_{i,M}\) denote the homogeneous coefficient of \(x_iM\)
and \(b_M\) the degree-two coefficient of \(M\). Actual
specialization in head \(i\) reads \(b_M+a_{i,M}x_i\).
If
\[
                   a_{i,M}a_{\ell,N}-a_{i,N}a_{\ell,M}\ne0,
\]
the head \(i\) constant colour \((a_{\ell,M},a_{\ell,N})\)
has an \(LJ\) palette. At head \(\ell\) read, using these
guesses, the two \(i\)-coefficients and
\(a_{\ell,N}b_M-a_{\ell,M}b_N\). This is a constant label
there, with at most \(LJ^3\) retained values by §1, using the
nonzero drift in \(M\) or \(N\) for the simple cubic graph.
At head \(i\) each such value gives at most one actual \(x_i\)
by the nonzero determinant. This contradicts \(s\gg LJ^3\)
as follows from (1) and \(r_*^3=M^{1/3}\le n^{2/3+o(1)}\).
This is not a genericity assertion about any given supplied cut:
it pays exactly the cuts possessing such a pivot.

## 3. Dense rank degeneration of the top cubic

Let \(U_i\ne0\) be the coefficient of the product of the three
distinct slots other than \(i\), and suppose every disjoint
\(2\)-by-\(3\) block of coefficients of \(x_i M,x_\ell M\)
with \(M=x_j^2,x_jx_k,x_k^2\) has rank at most one. Write
\(B_j\) for the common value of \(U_i[x_i x_j^2]P\) over
\(i\ne j\). It is well defined: the shared \(x_jx_k\)
column in the two rows is \((U_\ell,U_i)\), both nonzero.
Consequently, before the ambient cubic gauge,
\[
        P_3=\lambda L_1^3+L_1\sum_i q_i x_i^2+\sum_i c_i x_i^3,
 \quad L_1=\sum_i u_i x_i,\quad
        u_i=U_i^{-1},\quad
        \lambda=(\prod_iU_i)/6,\quad
        q_i=B_i-3\lambda u_i^2.                                     \tag{4}
\]
This explicitly assumes all these rank conditions. It need
not classify a cut where a nonzero cross minor merely lacks
a common normalization.

When at least two \(B_j\) are nonzero, the mixed coefficients
of the four complementary cubic tops determine the whole
mixed top up to scale. Indeed a repeated monomial gives a
shared nonzero normalizing coefficient in the two complements
which contain it. A nonzero \(B_j\) provides such coefficients
on all three pairs of heads other than \(j\); the union of
two such triangles is connected. Nonzero distinct triple and
repeated coefficients are not affected by the pure cubic
gauge. First restrict each of the four top palettes to \(LJ\)
by the single-valued rule, so there are at most \(LJ^4\)
global mixed-top guesses. Denote this palette size by \(P\).
Choose a common scale and loading normalization within each
guess. No arithmetic bound on the numeric values is needed
for the following incidence counts.

Write the lower quadratic gauge in the form
\[
 P=\lambda(L_1+B)^3+(L_1+B)Q_{\rm diag}
          +\sum_i c_i x_i^3 +R_2+\ell\cdot X+c,\qquad
 Q_{\rm diag}=\sum_i q_i x_i^2 .
 \tag{5}
\]
Choose the scalar \(B\) by requiring one shared mixed
quadratic coefficient of \(R_2\) to be zero. The coefficient
of that monomial in \(3\lambda L_1^2+Q_{\rm diag}\) is
nonzero because all loadings are nonzero. At head \(i\) it
is directly measurable in the ternary coefficients:
its ratio to that known coefficient is \(Z=B+u_i x\).
After subtracting \(Z(3\lambda L_{\ne i}^2+Q_{{\rm diag},\ne i})\)
the ternary quadratic remainder is \(R_{2,\ne i}\).
For a surviving slot \(j\), subtracting \(3\lambda u_j Z^2\)
from the actual linear coefficient gives the record
\[
                     W=\ell_j+2R_{ij}x+q_i u_j x^2,                   \tag{6}
\]
with \(R_{ij}\) the matrix entry (the monomial coefficient
of \(x_ix_j\) is \(2R_{ij}\)). One can kill a fixed pure
cube in an additional shared slot; changing that gauge
changes \(\ell_j\) by a level-dependent constant but not the
shape of the curve in (6).

If some \(q_i\ne0\), choose distinct target \(i\), helper
\(\ell\), and secondary slots \(j,k\). Use \(x_jx_k\) for
the shared gauge coefficient. At helper \(\ell\) the constant
label \((\text{mixed-top guess},R_{ij})\) is readable using
the \(P\) guesses, and the shared gauge coefficient drifts
nontrivially on that head. Section 1 retains \(LP^2J\le LJ^9\)
shape choices \((u_i,q_i u_j,2R_{ij})\), with the guessed
normalization included. At head \(i\), (6) gives exactly (2).
The four-edge comparison pays this case.

If exactly one \(B_j\ne0\), the repeated terms still connect
the other three heads \(i,\ell,k\); normalize \(u_k=1\) and
recover their \(U\)-ratios and common coefficient scale, with
\(P\le LJ^3\). The unrecorded \(U_j\) never enters the needed
data separately. In fact \(\lambda u_j\) is known from a true
distinct coefficient \(U_\ell=6\lambda u_j u_i u_k\);
\(q_i=-3\lambda u_i^2\), so \(q_i u_j\ne0\).
All coefficients used in the pivot \(x_jx_k\), the subtraction
reading \(R_{ij}\), and the linear correction
\(3\lambda u_j Z^2\) depend only on \(\lambda u_j,u_i,u_k\).
The same argument yields at most \(LJ^7\) shapes and pays
the case.

There is a similar common-ruler subcase with all \(B_i=0\).
If at least two pure leading coefficients differ, the difference
of the two shared pure-cube coefficients is visible modulo the
Fermat equation, so joins the two complementary heads. The
graph of joins is connected or contains a connected triple:
when three coefficients coincide the precisely distinguished
head can be isolated; otherwise the joins connect all four.
Use this graph in place of the repeated monomials and the
same computation on the recovered three-head scale. If all
pure coefficients agree, remove their common cubic-score part.
Any nonzero lower diagonal coefficient gives another common
ruler: in the absence of repeated top cubic monomials the
quadratic diagonal of slot \(j\) is unchanged at every head
other than \(j\). Its true scale connects those three heads,
and the same missing-\(U_j\) calculation pays that case.
The common-ruler statements do not pay fully multi-affine
lower terms when all these candidate rulers are zero.

## 4. Perfect cube mixed top

If every \(q_i=0\) in (4), all \(B_i\ne0\).
Two different complementary top palettes determine the mixed
top (their two-slot overlap has a repeated mixed coefficient,
and the loadings in a complementary triple can be recovered
from its repeated and distinct coefficients). Hence \(P\le LJ^2\).
Normalize \(u_r=1\) at a reference slot \(r\), and the square
coefficient scale by \(\lambda=1\). Kill the pure cubic at
\(r\) and gauge \(B\) using the quadratic pivot \(x_r^2\);
these are common to the other three heads. With \(q_i=0\),
the true head \(i\) records, in addition to \(Z_i=B+u_i x\)
and the complementary \(R_2\),
\[
 V_{ij}=\ell_j+2R_{ij}x,\qquad
 U_i=c+\ell_i x+R_{ii}x^2+c_i x^3 .
\]
Here \(U_i\) on this display denotes a **constant coefficient
record**, not a distinct triple coefficient.

If some \(R_{ii}\ne R_{i\ell}u_i/u_\ell\), choose \(r,j\)
as the two other slots and use head \(j\) to restrict the
constant data \((R_{i\ell},R_{ii},\text{top guess})\) to
\(LJ^5\) values. At helper head \(\ell\), use these guesses
to read the invariant
\[
                    I=V_{\ell i}-2R_{i\ell}Z_\ell/u_\ell
                         =\ell_i-2R_{i\ell}B/u_\ell
\]
and the pure cubic coefficient \(c_i\). This leaves \(LJ^{11}\)
classes. Write \(q=R_{i\ell}/(u_i u_\ell)\). At head \(i\)
the record \(W=U_i+c_iK-qZ_i^2\) with this class has form
\[
 c+c_i h-qB^2+(I-\kappa c_i)x+
                             (R_{ii}-q u_i^2)x^2.
\]
Thus (2) applies with nonzero quadratic term and pays this
case.

If there is no such pair \(i,\ell\), matrix symmetry gives
\(R_{ii}/u_i^2=R_{i\ell}/(u_i u_\ell)\) all equal. Hence
\(R_2\) is proportional to \(L_1^2\); its gauge \(R_{rr}=0\)
forces \(R_2=0\). Put \(\beta_i=\ell_i-\kappa c_i\) and
\(\rho_i=\beta_i/u_i\). If all \(c_i\) and all \(\rho_i\)
agree, subtract a multiple of the true cubic score: the
remaining polynomial is univariate in the raw linear form
\(L_1\), so the affine receiver pays it. Otherwise pick
\(i,\ell\) with \((c_i-c_\ell,\rho_i-\rho_\ell)\ne(0,0)\)
and use a reference outside those slots. At head \(i\) the
constant \((c_\ell,\rho_\ell)\), with top guess, has a palette
of size \(LJ^5\). At helper \(\ell\) guess it and read the
constant
\[
  I_\ell=U_\ell+c_\ell K_\ell-\rho_\ell Z_\ell
                        =c+c_\ell h-\rho_\ell B
\]
together with \(c_i,\beta_i\). There are \(LJ^{11}\) choices.
Back at head \(i\),
\[
 U_i-\rho_\ell Z_i-I_\ell+c_\ell K
       =(c_i-c_\ell)g(x)+(\beta_i-\rho_\ell u_i)x
\]
is a nonconstant polynomial in the true anchor given that
class. It allows at most three \(x\)'s. But \(s\gg LJ^{11}\)
by the linear comparison in §1. So the perfect cube top
case of the dense degeneracy is paid as well.

## 5. A separate fully homogeneous multi-affine case

The purely homogeneous square-free cubic, with no lower terms,
\(\sum_i U_i\prod_{j\ne i}x_j=0\), is an affine row in the
four reciprocal raw coordinates after dividing by the nonzero
product of actual positive roots. The repaired direction-split
receiver also works for this row. The joint ternary
\((\sum g,\sum 1/x)\) energy is \(\ll Ln^3\): write
\(e_2/e_3=a/b\) in lowest terms. Then \(e_2=a d,e_3=b d\)
and with \(s=e_1\),
\[
                    K=g(s)+3d(b-as).
\]
The nonzero integer \(a^3K-b^3-\kappa a^2b\) is divisible
by \(b-as\); it is nonzero since \(b/a=(\sum 1/x)^{-1}\)
lies below every large positive root, so \(g(b/a)<K\).
The divisor fixes \(s\), then \(d\), then the multiset.
Hölder gives the same norm for fixed nonzero weighted reciprocal
coefficients (embed all reciprocals and weights in a common
integer lattice for Haar; the individual divisor bound involves
only the true triple denominator of polynomial height).
If at most two reciprocal coefficients are active, the raw
parallel argument instead uses the elementary binary identity
\((a x-b)(a y+b)=-b^2\) when \(1/x-1/y=a/b\ne0\).

For all-active rows condition on the last raw head \(x\); its
coefficient chart is a curve \((K,t)=(h-g(x),c-d/x)\) of
bounded degree. The true selected ternary plane is in reciprocal
coordinates (after clearing denominators a surface of fixed
degree); distinct fixed-direction planes meet on a reciprocal
line. If that line were contained in a true ternary level, the
rational function \(\sum g(1/u_j)\) would be constant there.
Every nonconstant reciprocal coordinate has an affine zero on
the parametrizing line. Any unmatched pole is impossible;
paired poles can cancel only for coordinates that are negatives
of each other by the real cubic leading, excluded on the
positive roots, and three poles at the same point force all
three reciprocals proportional. In the latter case all raw
coordinates on the actual positive arc have the same sign,
so their leading residues cannot cancel. Thus such a line
has only boundedly many actual points. The usual rich-plane
packing, the joint norm above and the direction-split crossing
apply. Repeated-chart polynomial substitution is nonzero
because the ternary \(g\)-sum and a nonzero linear reciprocal
reading are algebraically independent, as seen by their
nonproportional Jacobian vectors in three independent variables.
This argument is a homogeneous reciprocal payment only, not
a claim for arbitrary lower multi-affine coefficients.
