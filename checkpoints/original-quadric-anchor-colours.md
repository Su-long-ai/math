# True quadric colours, a four-edge decoder, and the ninth-scale cut

**Proved avoidance statements, not a bound for the unrestricted moment.**
Use the [signed four-pencil notation and transfer](original-signed-four-pencils.md).
Take a fixed integral cubic \(f\), \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\),
any fixed signs on the four slots and \(T=\sum_H r_H^2=T_8(A)\), where
\(r_H\) counts the true signed four-root score \(H\). Work at critical
height \(M\le n^{2+o(1)}\). For a sequence of per-level cuts \(P_H\)
write
\[
 \mathcal B(P)=\sum_H r_H\,
   \#\{X\in A^4:\ \text{signed score of }X=H,\ P_H(X)=0\}.
\]

* **Arbitrary quadrics, all positive excess.** For any fixed \(\delta>0\),
  \(T\ge n^{5+\delta}\) implies \(\mathcal B(P)\ll T n^{-c}\)
  for some \(c=c(f,\delta)>0\), for independently chosen nonzero
  polynomials of degree at most two in **all four** slots. This includes
  every pattern of mixed terms, with no coefficient bound.
* **Three-slot cuts, excess above \(1/9\).** For any fixed \(\delta>1/9\),
  \(T\ge n^{5+\delta}\) implies the same conclusion for every nonzero
  polynomial of degree at most \(n^c\) in **any three** slots, still
  chosen separately per level. This improves \(1/6\) of the four-pencil
  argument at this height.
* In either assertion real or complex coefficients are allowed. In the second
  assertion one may equivalently allow all four variables and exclude
  polynomials vanishing identically on the affine four-score hypersurface
  for the specified \(H\). Indeed divide by the hypersurface equation,
  monic up to a constant in one variable, then take the resultant in
  that variable. The latter is nonzero by irreducibility and has degree
  \(O(\deg P_H)\); shrink \(c\) as needed.

There is no implication here that \(T\ll n^{5+1/9+o(1)}\).
A concentration theorem supplying one of these cuts or a different
global argument would still be necessary. The proof is given as a
contradiction along sequences with losses \(L=n^{o(1)}\), allowed to
change from line to line. If the fixed-power statements were false,
taking exponents tending to zero produces such a sequence with degrees
\(n^{o(1)}\), \(\mathcal B(P)\ge T/L\). Conversely all strict power
contradictions below tolerate a sufficiently small fixed exponent
(depending on the excess margin); this also allows a sufficiently small
fixed height slack above 2.

## 1. Reduction to one common surface on each actual level

Make the signed affine transformation of the four-pencil proof, so each
slot is on the same strictly monotone integer tail or its reflection,
of height \(O_f(M)\), and the score is
\[
     H=\sum_{i=1}^4 g(x_i),\qquad g(x)=x^3+\kappa x .
\]
Use the **original** weights \(r_H\) even after excluding bounded initial
roots and owners with an internal repetition. The cost of those deletions,
the bound \(r_H\le Ln^2\), and the binary sum and difference caps on
the retained words are as in that proof, §1. In particular no two of
the signed roots in a retained word sum to zero. A complex cut can
be replaced by its real or imaginary part when that part is not
redundant.

Select one dyad \(R\le r_H<2R\) on \(Q\) levels with a stock of
at least \(T/(LR)\) unweighted hits. Write
\[
 R\ge T/(Ln^4),\qquad Q\le Q_0=T/R^2,\qquad R\le Ln^2.       \tag{1}
\]
A stock is called substantial if it still has \(T/(LR)\) words.
If needed keep only levels with at least \(R/L\) credited words, since
there are at most \(Q_0\) levels. All further selections use this **same**
\(R,T,Q_0\), even when the distinguished slot changes. Losing \(Ln\)
words on each level or \(Ln^4\) in total weighted mass is harmless.

For the three-slot assertion apply the four-pencil proof §§1,3,5
and [bounded four-head divisors](original-bounded-four-head-surface-divisor.md).
Here and in the [quadratic Stein calculation](../notes/original-quadratic-double-anchor-and-four-head-divisors.md),
[third and fifth strata](original-three-five-divisor-and-double-plane-payment.md)
and [moving plane](original-connected-plane-moving-direction-payment.md),
positive-tail notation also applies with the **prescribed signs absorbed
slot by slot**. The actual inputs to those arguments are:

1. the no-zero-binary-sum, binary-difference and \(Ln\) ternary bounds
   on distinct tail words, valid after the above deletions;
2. the common size and height bounds and the algebraic equation in the
   signed coordinates, not positivity of the individual variables;
3. for a head profile, an intersection bound on subsets of that one
   signed slot. Reflect that slot to the common tail in the
   multiplicity argument if necessary. The other three Fourier factors
   have the same absolute value, since \(g\) is odd. The profile
   differencing itself uses an interval on which the second derivative
   has fixed strict sign, not the sign of the original root.

Select a rational, geometrically integral projective surface \(W_H\) on
the smooth cubic threefold \(X_H\) of true score \(H\), with all pairs
of coordinate functions algebraically independent, as in those notes.
A nonrational component has its integer points on a lower-dimensional
intersection; a dependent pair leaves \(Ln\) words per level. The
singular \(X_H\)'s are confined to finitely many scores. The geometric
generic degree per head means the degree of one irreducible component
of the generic coordinate slice over the algebraic closure of the
head field. The specialization argument in the four-pencil proof and
the rational Picard calculation there apply to a rich actual component.
If a head has degree at least nine, choose that head and group levels
by its index. The same proof gives
\[
             r\le L M^{1/9},\qquad
             \frac{T^2}{Lr n^{10}}\le 1,
\]
impossible for \(\delta>1/9\). A generic degree not divisible by three
cannot furnish a rich rational component on the good ternary levels.
Singular plane heads are excluded there as well. Hence each head
remaining is a smooth plane cubic or of degree six. For the latter,
the true good-level sextic is a quadric section by the same Picard
calculation. All-conjugate-factor statements concern the same \(W_H\).
When the generic component is called a quadric section in the supporting
notes, this follows also directly: containment in a quadric at every
rich actual anchor does not alone prove a generic assertion, but
the needed specialization check is elementary **after** the class
has been bounded, as detailed at the end of this section.

The bounded-divisor argument gives \(W_H\sim dH_{\rm hyp}\) with
\(d\le5\). The third and fifth strata note removes \(d=3,5\);
the quadratic Stein calculation removes \(d=4\). For \(d=1\) apply
the all-excess affine result. We are left with \(d=2\).

For the **quadric** assertion start instead at this last reduction:
the same rational-component and pair deletions work for a four-variable
quadric, and the total class of the cut is at most two hyperplanes.
The degree of each fibre component is at most six; thus the
degree-nine step and its threshold are not used. On a smooth threefold
the selected class-two divisor is a genuine quadric cut. A rich level
has a rational primitive equation of height \(M^{O(1)}\) for it:
bounded-degree evaluation minors give a nonzero quadric on all
selected marks, and any such quadric must vanish on the chosen
surface since its proper intersection has only \(O(n)\) actual grid
points. The class then fixes the divisor and hence the quadric up to
scale, since the cubic ideal has no degree-two element. This height
observation will be used for the product argument below.

At \(d=2\), [disconnected plane heads](original-three-five-divisor-and-double-plane-payment.md#3-a-d2-head-with-two-plane-components)
are paid by the direction split, as are all-plane surfaces by the
four-pencil proof; [a moving plane head](original-connected-plane-moving-direction-payment.md)
is paid if any head has a connected sextic. Thus **all four heads**
in the remaining stock have one geometrically integral sextic as
generic fibre. At each nonexceptional actual anchor this holds as
well: the degree-preserving plane projection and absolute-factor
specialization of the four-pencil proof give an irreducible degree-six
image, with the original quadric and cubic bounding the total degree
by six. The sextic determines the specialized ternary quadric up to
scale by the divisor argument. These conclusions use at most \(L\)
exceptional anchors per level, at cost \(Ln\). We may assume the
quadric has a nonzero mixed coefficient, as
[separable quadrics](../notes/support-astra63-separable-cubic-mixed-pencil.md)
are already paid at every fixed excess in polynomial height.

**Specialization check for the higher-divisor reduction.**
The bound \(d\le5\) uses degree, number of components, the smooth
plane property and fixed-boundary multiplicities, **not** generic
quadric containment. After that bound, at a sextic head the movable
divisor has class \(2b_iH_0\), with \(b_i=1\) or 2. With \(b_i=1\)
it is a quadric section by restriction. With \(b_i=2\) a rich actual
component gives one quadric by the good-level Picard calculation;
the complementary effective class \(2H_0\) is cut by a second quadric.
Hence, for the homogeneous ternary slice of the defining form,
\[
             P_d(x t,Y,t)=t^{v_i}Q_x(Y,t)R_x(Y,t)
                                   \pmod{S_{H-g(x)}(Y,t)}
\]
up to common scale. Here the specialized cubic is smooth on the
retained levels, and the fixed component at infinity has exactly
multiplicity \(v_i\) off boundedly many \(x\)'s by the first nonzero
normal form; \(d-v_i=4\). The existence of the displayed factorization
is the projection of a system of polynomial coefficient identities
(with an auxiliary polynomial multiplier for the cubic), of absolutely
bounded degree and dimension. If not generically true, its image on
the \(x\)-line is finite of absolutely bounded size: take Zariski
closure and bound the number of irreducible components by Bézout,
using a further inverse variable for any nonvanishing guard.
Such exceptional anchors cannot support a substantial stock.
Thus the generic factorization holds over the algebraic closure of
the head field. Each generic movable component has degree six, so
these are its two quadric sections. This supplies the generic input
to the fourth and fifth strata calculations without using a
specialization of a geometric Picard group.

## 2. Colours that survive deletion of a root

Write the remaining rational affine cut (with level dependence implicit)
as
\[
 P=\sum_i a_i x_i^2+\sum_{i<j} a_{ij}x_ix_j+\sum_i b_i x_i+c_0,
                     \qquad a_{ij}=a_{ji}.
\]
Here \(b_i\) now denotes a **linear coefficient**, not the component
count of §1. A head \(i\) is a choice of which root to fix. The quadratic
coefficients away from \(i\) are unchanged in the specialized ternary
quadric; its other coefficients are
\[
                b_j+a_{ij}x_i\ (j\ne i),\qquad
                c_0+b_i x_i+a_i x_i^2.                                  \tag{2}
\]
In every head some surviving quadratic coefficient is nonzero since
the slice is sextic. Their use is projective unless a normalization is
specified. Grouping the finitely many zero patterns and choices of
normalizing coefficient does not affect a power saving.

On any substantial substock apply the transfer of the four-pencil proof
§1 with this head. In the notation there, for a single rich curve
chosen at each of \(N\) true ternary totals \(K=H-g(x_i)\), we have
\[
 \begin{gathered}
 Nrs\ge T/(LR),\qquad Nr\le n^3,\qquad s\ge T/(LRn^3),\\
 r\le Lr_*,\qquad r_* = n^{1/3},\qquad
 I\ge Ns/L,\qquad Ns^3/Q_0^2\ge TR/(Lr_*n^6).                         \tag{3}
 \end{gathered}
\]
Here \(I\) counts actual incidences between the selected \(K\)'s and
the levels \(H\), using just one anchor per incidence. The last
inequality follows from the others; the cap on \(r\) follows because
the selected sextic has at least \(r/L\) actual words and the affine
curve bound gives \(LM^{1/6}\) points. In particular at each selected
\(K\) the whole projective ternary coefficient vector (2) and its
quadratic part are **the same on all its retained incidences**.
We can reselect (3) after every restriction on the original hits.
There is no assertion of simultaneous regular degrees in four
graphs obtained by four restrictions in turn.

Define the scale
\[
                    J=1+\frac{r_*n^6}{TR}.
\]
The crucial comparisons, with the **same** \(R\) throughout, are
\[
 \begin{split}
 J&\le 1+Ln^{1/3-2\delta},\\
 \frac{J^3}{s}&\ll L\left(\frac{Rn^3}T+
                 \frac{r_*^3 n^{21}}{T^4R^2}\right)
         \le L(n^{-\delta}+n^{-6\delta}).                             \tag{4}
 \end{split}
\]
The second term uses \(R\ge T/(Ln^4)\) and \(r_*^3=n\).
In particular every loss \(L\) incurred below can be absorbed.

**Colour rule.** Suppose that a class \(\Gamma(H)\) is fixed for
each level and can be read from (2) and its surviving top, without
the deleted root. On a substantial substock only \(LJ\) such classes
are needed. More generally, suppose the read is a list of at most
\(P_0\le LJ\) possible classes at each specialized quadric and contains
the true class. When the head has a mixed entry \(a_{ij}\ne0\),
only \(LP_0^2J\) classes are needed on a substantial substock.

Here are details. Group by dyadic size \(Q_\Gamma\asymp Q_*\) of
the label classes before selecting (3), retaining a substantial
substock. Write \(C\) for the number of classes in the group;
\(C Q_*\le Q_0\). For the mixed head, normalize by one surviving
quadratic coefficient. Plot the vertex \((K,t)\) with the normalized
\(t=b_j+a_{ij}x_i\). Each \(H\) is the genuine cubic graph
\[
                        K=H-g((t-b_j)/a_{ij}).
\]
Different \(H\)'s give distinct physical curves: the leading and
quadratic terms determine the real slope and shift inside \(g\);
the constant then determines \(H\). Two distinct marked vertices
have distinct \(K\)'s, so the binary nonzero difference cap gives
marked pair codegree at most \(L\). Apply the simple marked crossing
bound (the distinct-curve case of [two crossings, §1](original-two-crossings-real-paired-root.md))
in each class. Each \(K\) occurs in at most \(P_0\) classes. Thus
\[
 I\le L\bigl(P_0N+Q_0+
        (P_0N)^{2/3}(Q_0^2/C)^{1/3}\bigr).                              \tag{5}
\]
Indeed use Hölder and \(\sum Q_\Gamma^2\ll Q_0^2/C\). The first
two terms are negligible by (3)–(4) and \(Q_0/(Ns)\le Lr_*/R\).
Cubing (5) and using (3) proves \(C\le LP_0^2J\).
For a nonmixed head only the single-valued rule is needed.
Use the [second drawing](original-two-crossings-real-paired-root.md#4-the-two-planar-estimates)
split by the classes at both vertices and labels. The extra
repeated-component term summed by Cauchy is
\(L\sqrt{N n^2 Q_0/r}\); squared relative to \(Ns\) this is
at most \(L n^2/(Rs)\le L n^{-\delta}\). This establishes the
single-valued rule in full. In particular it works for the entire
projective top away from the head, and for any extra lower invariants
unchanged on that head.

**Recovery rule.** After such restrictions, suppose that for a
different head the specialized quadric at \(K\), together with one
of at most \(LJ^3\) fixed classes, determines \(x_i\) with bounded
ambiguity. Reapply (3) on this stock. Since a true anchor fixes
\(H=K+g(x_i)\), this gives \(s\le LJ^3\), contrary to (4). No
modular lifting or cross-level independence is assumed.

## 3. The mixed matrix outside the dense rank-one case

First take distinct \(i,\ell,j,k\) with
\[
 a_{ij}a_{\ell k}-a_{ik}a_{\ell j}\ne0,\qquad
                     (a_j,a_{jk},a_k)\ne(0,0,0).                        \tag{6}
\]
Normalize by a nonzero coefficient in that triple. At head \(i\)
the single-valued colour \((a_{\ell j},a_{\ell k})\) has a palette
of size \(LJ\). At head \(\ell\) each guess from this palette
permits reading the class
\[
 \bigl(a_{\ell j},a_{\ell k},a_{ij},a_{ik},
                   a_{\ell k} b_j-a_{\ell j} b_k\bigr)
\]
because the two linear translations in (2) cancel in the last
entry for the correct guess. Use the list rule to keep only \(LJ^3\)
classes. Back at head \(i\), applying that same linear functional
to the specialized coefficients now gives the stored last entry
plus \(x_i\) times the nonzero determinant (6). Recovery is impossible
by §2. If instead \(a_{\ell j}=0,\ a_{ij}\ne0\) and the same
normalization is available, the simpler head-\(\ell\) invariant
\((b_j,a_{ij})\) already gives the contradiction at \(i\).

For completeness write
\[
            (p_1,p_2,p_3)=(a_{12}a_{34},a_{13}a_{24},a_{14}a_{23}).
\]
If the products are not all equal, use the split into the two pairs
of a matching for which the **other two** products differ. This is
(6) whenever either pair has an internal edge or a nonzero diagonal,
by interchanging the two pairs if necessary. If no such split works
there are no diagonals, and the only edges are two disjoint edges:
indeed two or three possible splits with unequal other products
would have to be empty, and the sole nonempty matching must have
nonzero product. If all products vanish, the nonempty edge graph
has no two disjoint edges. It is a star or a triangle. In a star
take \(i\) its centre and \(j\) a neighbour; some leaf-position
diagonal is nonzero since otherwise the \(i\)-slice is a plane.
Choose \(j,k\) to include that diagonal, and \(\ell\) the unused
vertex. In a triangle take \(i,j,k\) on the triangle and
\(\ell\) isolated. In either case use the simpler invariant just
proved. The empty graph is separable. Thus only the disjoint
matching and the all-equal nonzero products remain.

### Two disjoint edges

Complete the two products, writing the cut in the form
\[
               \alpha(x+u)(y+v)+\beta(z+r_0)(w+s_0)=c,
                         \qquad \alpha\beta\ne0.                      \tag{7}
\]
The shifts are rational of polynomial height by §1. Words with
any shifted factor zero cost \(Ln\) per level. At head \(x\)
normalize by \(\beta\); the specialized polynomial directly gives
\(r_0,s_0\), and
\[
     A=(\alpha/\beta)(x+u),\qquad B=Av-c/\beta
\]
using the coefficient of \(y\) and subtracting \(r_0s_0\) from
the constant. At head \(z\) normalize by \(\alpha\); read \(u,v\)
and \(A'=(\beta/\alpha)(z+r_0),\ B'=A's_0-c/\alpha\).
First restrict each pair of shifts to \(LJ\) possibilities by
the single-valued rule. If \(c\ne0\), guess \((r_0,s_0)\) at head
\(z\) to recover \((u,v,r_0,s_0,c/\alpha)\). The list rule gives
\(LJ^3\) such classes. At head \(x\) the class now gives
\(c/\beta=Av-B\), hence \(\alpha/\beta\) and then \(x\).
Apply the recovery rule.

If \(c=0\), fix one joint shift class, from at most \(LJ^2\)
possibilities. Two credited words at the same \(H\) in this class
satisfy
\[
 (x+u)(y+v)(z'+r_0)(w'+s_0)
                 =(x'+u)(y'+v)(z+r_0)(w+s_0).
\]
Fix the four roots on the left. Clearing polynomial-height
denominators in the corresponding factors on both sides, a nonzero
integer product has at most \(L\) ordered signed factorizations.
Each factor fixes its root. Therefore the sum over \(H\) of squared
credited counts is at most \(LJ^2 n^4\); each level has just one
class, and the words themselves fix the level. Cauchy gives weighted
mass at most \(LJn^2\sqrt T=o(T/L)\) by (4).

## 4. Dense equal products: a translated cubic and a four-edge count

Suppose \(p_1=p_2=p_3\ne0\). Normalize the nonzero loading at a
reference slot, called 1, to \(u_1=1\). Up to scale the equation is
\[
 P=\left(B+\sum_j u_jx_j\right)^2+
               \sum_j d_jx_j^2+\sum_j e_jx_j+\gamma,\qquad e_1=0 .
                                                                            \tag{8}
\]
Indeed before scaling the common factor of the square is
\(a_{1j}a_{1k}/(2a_{jk})\) for any distinct \(j,k\ne1\) by the
product identities. Normalize by that factor, recover \(u_j\)
from the edge \(1j\), and take \(2B\) to be the normalized linear
coefficient at 1. At **any head \(i\ne1\)** the same rule on the
remaining three mixed edges fixes the same scale from the
specialized quadric. It reads all \(u_j,d_j,e_j\) for \(j\ne i\)
and the two actual coordinates
\[
              Z_i=B+u_i x_i,\qquad
              W_i=\gamma+d_i x_i^2+e_i x_i .                            \tag{9}
\]
Here \(2Z_i\) is the surviving linear coefficient at 1, and \(W_i\)
is the specialized constant minus \(Z_i^2\). The data in (9) are
well-defined at each selected \(K\), even if the missing root is
not known.

If all \(d_j=0\), the nonconstant residual linear vector cannot be
proportional to the loading: otherwise the equation is a polynomial
in one linear form and splits over \(\mathbb C\). Thus choose
\(i,\ell\ne1,\ i\ne\ell\), with
\(\rho_i=e_i/u_i\ne \rho_\ell=e_\ell/u_\ell\). The reference
may be chosen outside any pair with different ratios; changing the
reference effects a common shift and nonzero scaling on the
ratios, preserving their inequality. At head \(i\) the single-valued
colour \(\rho_\ell\) has an \(LJ\)-palette. At head \(\ell\) guess
it and read
\[
        (u_i,e_i,\rho_\ell,W_\ell-\rho_\ell Z_\ell)
                    =(u_i,e_i,\rho_\ell,\gamma-\rho_\ell B).
\]
There are \(LJ^3\) retained classes. Subtracting their last coordinate
from \(W_i-\rho_\ell Z_i\) recovers
\((e_i-\rho_\ell u_i)x_i\), a contradiction.

Now take \(d_i\ne0\), choosing the reference outside \(i\).
Use a third head \(\ell\notin\{i,1\}\) to restrict
\((u_i,d_i,e_i)\) to at most \(LJ\) classes. Apply (3) at \(i\).
For each fixed class make the bipartite graph with left nodes
\((H,B,\gamma)\), right nodes \((K,Z_i,W_i)\), and just the
retained true incidences. The vector from left to right on an
edge of colour \(x=x_i\) is
\[
                        (-g(x),u_i x,d_i x^2+e_i x).
\]
This is an invertible linear transformation of \((x,x^2,x^3)\).
The graph is simple, and its edge colouring is proper since for
either known endpoint the anchor determines the other level, and
each level supplies only one vertex on its side within this class.

**Four-edge lemma.** For \(q\) left and \(v\) right vertices in
one class, the number of edges is at most
\[
                       L\bigl(q+v+v^{1/2}q^{3/4}\bigr).                \tag{10}
\]
Indeed suppose there are \(I_0\gg q+v\) edges with a sufficiently
large implied constant. Successively prune left degrees below
\(I_0/(4q)\) and right degrees below \(I_0/(4v)\), keeping at
least half the edges. There are \(\gg I_0^4/(qv^2)\) walks
left–right–left–right–left with all four anchor colours distinct:
start with any remaining edge and at each extension at most three
edges are excluded by the proper colouring.

For given endpoints the directed displacement fixes the three
differences of powers
\[
             s=a+b-c-d,\qquad t=a^2+b^2-c^2-d^2,\qquad
             z=a^3+b^3-c^3-d^3,
\]
where the first and third traversed colours are \(a,b\) and the
other two \(c,d\). Put \(h=c+d,\ D=(s^2-t)/2\). Then
\[
 ab=cd+sh+D,\qquad z=s^3-3D(h+s)-3s\,cd .
\]
If \(s\ne0\), then
\[
           (sc+D)(sd+D)=D^2+s(s^3-3Ds-z)/3 .
\]
The right side is a fixed integer of polynomial height on actual
edges. It is nonzero: for instance \(D=-sc\) would imply
\(\{a,b\}=\{d,c+s\}\). Divisors thus recover \(c,d\) in at most
\(L\) ways and \(a,b\) up to interchange. If \(s=0\), then
\(t\ne0\) since otherwise the two pairs are equal, and
\(h=2z/(3t)\). Now \((a-c)(b-c)=-t/2\ne0\), a divisor problem
again: the sum of the two factors is \(h-2c\), determining \(c\).
This accounts for all sign patterns of actual integer colours.
From a starting vertex an ordered sequence of colours determines
the walk. Thus there are at most \(Lq^2\) such walks, proving (10).

Sum (10) over the classes: right vertices may recur but there are
at most \(N\) in **each** class, and the left counts sum to at
most \(Q_0\). Hence
\[
       Ns\le L\left(Q_0+JN+N^{1/2}Q_0^{3/4}J^{1/4}\right).
\]
The linear terms are negligible by (3)–(4); the last would require
\[
 LJ\ge \frac{N^2 s^4}{Q_0^3}
       \ge \frac{T R^2}{L r_*^2 n^6}
       \ge \frac{T^3}{L r_*^2 n^{14}}
       \ge n^{1/3+3\delta}/L .
\]
This contradicts (4) for **every** fixed \(\delta>0\).
It completes the quadric assertion and hence the stated
three-slot assertion.

## 5. Scope, verification and next test

The [old-mark three-slot partition](original-three-slot-marked-boundary-and-jacobian.md)
can therefore use the unmarked boundary at critical height for
\(\delta>1/9\), with the same restrictions on its prime scales as
in the four-pencil conclusion. The argument does not allow the
surface to depend on the fourth root in addition to the level, does
not force a menu before viewing the target, and does not control the
isolated central signed signal.

At \(1/12<\delta\le1/9\) the curve bound allows a degree-nine
component as well. A falsifiable next test is the all-connected
class-three case: after normalizing the cubic modulo the total
score, can the degree-two and degree-one coefficients in its
specializations still expose three independent powers of a true
anchor with a small enough colour list for (10)? This is separate
from the larger problem of **supplying** any cut.

**Provenance.** The [bounded-class reduction](https://github.com/Su-long-ai/math/blob/10375209b849b4f5590a6196f03e6672e545a33a/checkpoints/original-bounded-four-head-surface-divisor.md),
[quadratic Stein argument](https://github.com/Su-long-ai/math/blob/c4aa383eca831d79a9bc15c30a990cf95d7010e1/notes/original-quadratic-double-anchor-and-four-head-divisors.md),
[remaining odd strata](https://github.com/Su-long-ai/math/blob/3526bc079e9288dc6a34983cda0f16a096f94bc3/checkpoints/original-three-five-divisor-and-double-plane-payment.md)
and [moving plane](https://github.com/Su-long-ai/math/blob/258a3ab31a044a3da1aff389d12a72aee54a4d2f/checkpoints/original-connected-plane-moving-direction-payment.md)
were reviewed together with the
[separable-reading calculation](https://github.com/Su-long-ai/math/blob/dcbd0295cba6caa834b753f93762413ee309dacd/notes/support-astra63-separable-cubic-mixed-pencil.md).
The present integration includes the generic-factor justification, a
common signed transfer, a direct distinct-chart colour rule, cross-minor
and product reconstruction, and the four-edge argument for dense
equal products. The [finite regression](../experiments/original_quadric_anchor_colours.py)
checks the exact algebra and dyad balances, **not** the asymptotic
or geometric claims.
