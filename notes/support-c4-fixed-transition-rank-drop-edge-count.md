# Fixed complete transition: the short-C4 seven-minor critical carrier is graph-sparse

**Status: proved, exact and original-prime versions.** On the clean short-C4 chart, fix the exact nonzero native switch \(t_0\). All physical hollow completions on the fixed-\((t_0,h)\) seven-minor critical carrier from [the crossed-principal rank theorem, §8](c4-b09-two-principal-generic-codim2.md) have at most \(M^{o(1)}nN_{t_0}\) count, where \(N_{t_0}\) is the number of available true fixed-\(t_0\) transitions. Count using either opposite transition pairing according to the vanishing factor. This also bounds the actual full rank-drop locus and works modulo the **original** bank-first globally root-injective prime. The unrestricted scalar eighth remains **OPEN**.

This implements the corrected enumeration in [the opposite-pair correction](integrator-c4-opposite-pair-enumeration-correction.md). In particular, the two unused physical chords are never treated as a finite algebraic cover and there is no post-edge high-book factor.

## 1. Exact setup and scope

Write \(P=P_\kappa=X^3+\kappa X\); a fixed cubic in the original variable may be depressed and rescaled by a fixed invertible affine change (exclude the finitely many primes obstructing this fixed normalization). Put
\[
Q(x,y)=x^2+xy+y^2+\kappa,\qquad d(x,y)=P(y)-P(x).
\]
All integer roots are actual members of a set of size \(n\) and polynomial-height in \(M\); over a good measuring prime \(p>3\) these same actual roots, not the whole field, must be globally injective modulo \(p\).

A physical \(\mathrm C_4\) uses true distinct matching roots \(a_i\) and four opposite-pair transitions
\[
E_{ij}=(c_{ij},e_{ij}),\qquad c_{ij}=(a_i,a_j),\qquad
d(e_{ij})-d(c_{ij})=t_0,\quad ij\in\{02,13,03,12\}.
\]
Assume the chord scores used in divisor readout are nonzero and the literal B09 factors are in their nonzero finite charts at the field under consideration. No geometric assertion is made on an already-discarded denominator/lambda or zero-score branch. The side condition \(p\mid t_0\) is not needed by the bound but is compatible with the original application.

For \(A=(x,y),B=(z,w)\), set
\[
\Delta(A,B)=(x-y)Q(z,w)-(z-w)Q(x,y),\qquad
R(A,B)=P(z)-P(x),
\]
\[
L(A,B)=(z-x)Q(w,y)-(w-y)Q(z,x),\qquad
\varphi(A,B)=\frac{\Delta(A,B)R(A,B)}{L(A,B)}.
\]
This is the literal \((j_AQ_B-j_BQ_A)/\mu(A,B)\), with \(\mu=L/R\). Changing the common gap-sign convention has no effect on the holonomies. For an ordered opposite pair \(E=(c,A),F=(b,B)\), let
\[
H(E,F)=\frac{\varphi(c,A)\varphi(b,B)}{\varphi(c,b)\varphi(A,B)}.
\]
Write \(H_1=H(E_{02},E_{13})\), \(H_2=H(E_{03},E_{12})\).

## 2. One edge condition with the complete first transition fixed

Fix \(E=(c,A)\), including both actual raw roots \(x,y\) of \(A\). At \(A\) write \(T_A=P'(y)\partial_x+P'(x)\partial_y\), the score-constant target-chord tangent. It changes neither source chord, the other target chord, nor the common native switch. Suppose \(P'(x)P'(y)\ne0\) in the field of the calculation.

On the live chart, \(T_A H(E,F)=0\) is equivalent to
\[
\frac{T_A\varphi(A,B)}{\varphi(A,B)}
=\eta,\qquad \eta=\frac{T_A\varphi(c,A)}{\varphi(c,A)};
\]
the right side depends only on the full fixed \(E\). Consequently, for the two unfixed target roots \(z,w\) it implies the polynomial equation
\[
G_E(z,w):=LR\,T_A\Delta+L\Delta\,T_AR-R\Delta\,T_AL-\eta LR\Delta=0 .
\]
The degree is absolutely bounded. More importantly, **for every fixed \(E\)** on the stated chart this polynomial is nonzero in the field under consideration. Indeed, on the formal divisor \(z=x\),
\[
R=0,\qquad T_AR=-P'(x)P'(y),\qquad L=-(w-y)P'(x),
\]
and \(\Delta(x,w)\) has quadratic leading coefficient \(x-y\ne0\). Hence \(G_E(x,w)=-P'(x)P'(y)L\Delta\) is not the zero polynomial in \(w\). This specialization is of a polynomial, not an evaluation of a rational holonomy on a bad chart.

Schwartz–Zippel on the actual two-root grid now leaves \(O(n)\) choices of \(B\). Over the measuring field this uses the fixed bank's raw-root injectivity, so an allowed residue pair has at most one true physical lift. For each such \(B\), the unknown source pair \(b\) has **exact nonzero integer score** \(d(B)-t_0\). The cubic factorization
\[
P(v)-P(u)=(v-u)Q(u,v)
\]
pays its true integer lifts by \(M^{o(1)}\): the nonzero gap divides the score once fixed denominators are cleared; after fixing the gap, the cofactor gives a nonzero quadratic in the other raw endpoint. Thus
\[
\#\{F:T_AH(E,F)=0\}\ll M^{o(1)}n.
\]
In particular, \(B\) is not counted on an algebraic cover defined only by its score modulo \(p\).

The symmetric tangent test with the second transition fixed also holds. With \(U_B=P'(w)\partial_z+P'(z)\partial_w\), the relevant \(\Delta,R,L\) are now polynomials in the unknown roots of \(A\) with \(B\) frozen. At \(x=z\), \(U_BR=P'(w)P'(z)\ne0\), \(L=-(w-y)P'(z)\), and \(\Delta(z,y)\) has quadratic leading coefficient \(-(z-w)\ne0\). This proves the same \(M^{o(1)}n\) conditional bound without requiring symmetry of \(\mu\).

If a distinguished endpoint is a root of \(P'\), there are at most two choices for it (over \(p\) use raw-root injectivity). At fixed \(t_0\) there are \(O(n)\) possibilities for its chord and \(M^{o(1)}\) exact lifts into a full transition by the other chord's fixed nonzero shifted score. The total pairs incident to such exceptional vertices are therefore \(M^{o(1)} nN_{t_0}\) even before any holonomy restriction.

## 3. The actual seven-minor factors

Use \(a_0=x_{01}, a_1=y_{01},a_2=x_{23},a_3=y_{23}\). As in the cited rank theorem, take rows \((g_1,g_2,g_3,t_0,h,H_1,H_2)\) and columns
\[
(a_0,a_1,x_{02},y_{02},x_{03},y_{03},x_{12}).
\]
Here \(g_1=h+d_{12}-d_{02}\), \(g_2=h+d_{13}-d_{03}\), \(g_3=d_{02}+d_{23}-d_{03}\), \(h=d_{01}\), and \(t_0=d_{02}-P(a_2)+P(a_0)\). While differentiating in the chosen columns, \(a_2,a_3,e_{13},y_{12}\) are frozen. Set
\[
d_{03}=h+d_{13}-g_2,\qquad d_{02}=g_3-d_{23}+d_{03},\qquad
P(a_0)=t_0-d_{02}+P(a_2),
\]
\[
P(a_1)=h+P(a_0),\qquad P(x_{12})=P(y_{12})+h-d_{02}-g_1 .
\]
These give a unimodular affine row change on the first five rows; the inverse is the displayed definition of those original rows in terms of \(P(a_0),P(a_1),d_{02},d_{03},P(x_{12})\). After the row change, expand in the three single-column rows \(P(a_0),P(a_1),P(x_{12})\). The remaining matrix is block diagonal up to permutation: \(d_{02},H_1\) on the \(e_{02}\) raw columns and \(d_{03},H_2\) on the \(e_{03}\) raw columns. The omitted derivatives may be nonzero but are killed by the single-column expansions. Thus the rational determinant is exactly
\[
J_7=\pm P'(a_0)P'(a_1)P'(x_{12})
             (T_{e_{02}}H_1)(T_{e_{03}}H_2).
\]
This is the **specific seven-by-seven** fixed-\((t_0,h)\) certificate of §8, not the older five-by-five certificate of §5 or a claim about arbitrary chosen minors. Clearing denominators creates no issue on a chart where they are all nonzero in the calculation field. The factorization is valid over characteristic zero and, separately, over the live original \(\mathbf F_p\); the latter need not be the reduction of an actual zero in characteristic zero.

The full intrinsic rank-drop point is also covered: rank \(<7\) forces the displayed minor zero. Alternatively the independent score-constant target tangents preserve all of the physical constraint rows, and the tangents from the two distinct pairings affect disjoint holonomies. If both pairings have some nonzero own-target tangent derivative then the holonomy differential has rank two on the constrained tangent space.

## 4. Graph-level payment in the corrected order

On the clean \(J_7=0\) branch, either a displayed raw derivative is zero or at least one of the two displayed target-chord holonomy derivatives is zero.

- For \(T_{e_{02}}H_1=0\) use \((E_{02},E_{13})\) as the counting edge. Sum the uniform conditional bound in §2 over the **complete** \(E_{02}\).
- For \(T_{e_{03}}H_2=0\) use \((E_{03},E_{12})\) instead and sum over complete \(E_{03}\).
- The factors \(P'(a_0),P'(a_1),P'(x_{12})\) each mark an actual root on at least one complete transition, so use the exceptional-vertex bound in §2.

For either edge choice, once both full transitions are fixed the other two target chord scores are known exactly ([corrected enumeration, §§1–3](integrator-c4-opposite-pair-enumeration-correction.md)). Only their true integer fibres are used, costing \(M^{o(1)}\). This proves
\[
\#\{\text{critical physical C4s at }t_0\}\ll M^{o(1)}nN_{t_0}.
\]
At the top scale \(N_{t_0}\asymp n^2\) this is the desired one-power reduction relative to \(N_{t_0}^2\). Summing the raw count over nonzero exact levels yields \(M^{o(1)}n^5\), since each four-root transition determines its own exact level and \(\sum_{t_0}N_{t_0}\le O(n^4)\). This also allows \(M^{o(1)}\) duplicate decorations per transition, such as a fixed number of prime-bank labels constrained to divide a nonzero polynomial-height exact value. It is a graph count, not an assertion about new uncontrolled weights.

The switched choice of graph matters. This proves a per-fixed-\(E\) degree bound for the **selected derivative relation** on its own pairing and a bound for the complete critical population; it does not assert that all completions charged via the other pairing have small degree on the first pairing. No extra factor is gained by interpreting the other pairing as a fresh large rooted book. Also, generic regular double-principal points that dominate source- or switched-label projections need not be on either rank-drop locus; this proof does not pay those points or supply any signed lower.


## 5. Intrinsic rank-drop Schur bound and the regular source projection

The intrinsic rank-drop locus is smaller than the chosen-seven-minor locus. It forces at least one pairing to have **both** target tangent derivatives zero: a nonzero tangent from each of the two pairings supplies differential rank two. After removal of the separately paid critical raw roots, the first and second fixed-transition results of §2 give both forward and reverse degree \(D_*=M^{o(1)}n\) for that pairing. If an edge has multiplicity at most \(M^{o(1)}\) from real auxiliary completions, absorb it into \(D_*\). The usual Schur bound now gives, for arbitrary nonnegative transition weights \(u_E,v_F\),
\[
\sum_{(E,F)} \sqrt{u_E v_F}
 \le D_*
 \left(\sum_E u_E\right)^{1/2}
 \left(\sum_F v_F\right)^{1/2}.
\]
This uses weight factorization on that same opposite pair. A zero of just the particular selected minor need not have both derivatives zero, so this Schur conclusion is not asserted for the entire selected-minor locus.

Conversely, at any clean double-principal point where these two **selected** target tangent derivatives are nonzero and every target score has a live raw derivative, projection of the fixed-\((t_0,h)\) double-principal locus to the source quartet is a submersion. First lift any source tangent variation preserving \(h\) by matching the four resulting target-score increments using an arbitrary live derivative on each target chord. Next use the two selected score-constant target tangents to independently cancel the changes in the two holonomies. The same proof applies to actual double principal at the native prime, with all these nonvanishing tests made in that field. Thus, on its usual rank-two source-\(\mu\) chart, the regular double-principal locus projects dominantly to the source-\(\mu\) coordinates. This is **not** a consequence that this regular branch is sparse: the expected two geometric equations can spend both ranks in the target directions while leaving the full source projection intact. A non-dominating source projection saving cannot be credited to this regular branch merely from codimension two.

## Reproducibility

Run [the independent BigInt dual-arithmetic regression](../experiments/c4_fixed_transition_rank_drop.mjs) with Node (standard library, no dependencies). It reproduces both published rational seven-minors (pure and normalized nonpure), the factorization on those and the genuine double-principal \(p=41\) fixture, and independent numerator-specialization checks. On the genuine \(p=41\) fixture it obtains \(J_7=17\), \(T_{e_{02}}H_1=21\) and \(T_{e_{03}}H_2=14\) modulo \(41\): that fixture is correctly **not** counted as rank-drop.
