# Arbitrary adjacent correspondence after the **four positive sources**

**Unconditional graph bound, not a supply theorem.** We use the same
depressed coordinates and losses as in the
[one-orientation jet argument](original-source-plane-curve-jets.md).
The two parameters here use the actual original positive matching
and a swap of two target entries. The correspondence is chosen
after the complete positive source \(P\), not two complete chords.
This complements, and has different quantifiers from, the
[absolute mixed-head curve bound](../checkpoints/original-true-adjacent-curve-menu.md).

## 1. Statement and actual coordinates

Put \(g(x)=x^3+3cx,\ F(Y)=\sum g(Y_i)\),
\(F_3(Y)=\sum Y_i^3,\ T=T_8(A)\), and \(\tau=(12)\).
Count \(P,Y\) from the actual depressed alphabet with \(F(P)=F(Y)\).
For any source \(Z\) write
\[
 \begin{aligned}
 L_Z(Y)&=\sum (Z_i^2+c)Y_i,&
 Q_Z(Y)&=\sum Z_iY_i^2-\sum(Z_i^2-c)Y_i,\\
 l_Z(Y)&=L_Z(Y)-L_Z(Z),&
 q_Z(Y)&=Q_Z(Y)-Q_Z(Z).
 \end{aligned}
\]
The two projective third parameters are
\([-l_P:q_P]\) and \([-l_{\tau P}:q_{\tau P}]\), since the true
linear and leading cubic chord coefficients are \(3l_P,-3q_P\).
Using \(\tau P\) rather than \(\tau Y\) just reindexes the sum.

After \(P\), choose **any** nonzero bihomogeneous polynomial of
bounded bidegree on this pair of projective lines, with arbitrary
complex coefficients. Let \(W\) count the true hits, allowing even
an undefined reading to pass. Then
\[
                    \boxed{W\lesssim n^{5/2}\sqrt T.}                \tag{1}
\]
This is uniform in all the choices, with no requirement that the
test be the graph of a function, or miss any distinguished point.
A bounded union covers any adjacent exchange. This note does not
treat a double exchange by pretending it is a single exchange.

As in the one-orientation argument we may reflect to the positive
increasing tail \(X\) with \(g(x)>0\), excise bounded-degree
exceptional sets of sources, and hence use \(D=F(P)>0\).
We can remove \(l_P l_{\tau P}=0\) by that argument as well.
Use finite coordinates
\[
         t_Z=q_Z/l_Z,\quad t'_Z=t_{\tau Z},\quad
         S_Z=Z_1+Z_2,\quad d_Z=Z_1-Z_2 .
\]
The equal-parameter stock was already paid in the
[true adjacent coincidence theorem](../checkpoints/original-adjacent-coincidence-fourth-scale.md)
with distinct exchanged pairs. Endpoint tangencies are individually
covered by the one-orientation theorem. Repeated \(P_1=P_2\) or
\(Y_1=Y_2\) costs \(\lesssim\min(T,n^5)\) by the fourth and sixth
moments. We henceforth restrict to the open part where
\(t_P\ne t'_P\), with both defined. An exact identity used below is
\[
 (t_Z-t'_Z)l_Z(Y)
   =d_Z(Y_1-Y_2)[Y_1+Y_2-S_Z(1+t'_Z)].                              \tag{2}
\]

## 2. Geometry and the two signs at infinity

For a fixed input pair \(t,t'\), the target equations are
\[
 F(Y)=D,\qquad q_P(Y)=t l_P(Y),\qquad
 q_{\tau P}(Y)=t'l_{\tau P}(Y).                                     \tag{3}
\]
Their common infinity points \(v\) solve
\(F_3(v)=P\cdot v^2=\tau P\cdot v^2=0\), where powers and products
of rows are coordinatewise. For generic \(P\) there are twelve simple
points, normalized as
\[
         (1,1,a,b)\quad\text{or}\quad (1,-1,a,b),                    \tag{4}
\]
six of each sign. All \(a,b\) are nonzero, \(L_P,L_{\tau P}\)
are nonzero there, and the six \(L_P(v)\) at minus points are
distinct. The nonempty open conditions, including the extra tests
in §5, are certified below. No point is real because \(P\) is
positive. In particular all fibres have dimension at most one,
so the map to \((t_P,t'_P)\) is dominant on the chart, and the
pullback of a nonzero curve test cuts surfaces on the irreducible
threefold \(F(Y)=D\).

Suppose another good source \(Z\) of score \(D\) shares a real-defined
geometrically irreducible target surface \(U\) of these tests,
on which both charts are generically defined. Its image in the
\(P\)-chart has curve closure \(\Gamma\); the same holds in the
\(Z\)-chart. At a generic point of \(\Gamma\), each moving fibre
component in \(U\) meets infinity. All such points are simple
with transverse infinity section by the independent three gradients
there. As in the one-orientation jet argument, at a direction
\(v\) occurring generically we have, with \(s=Y_1\),
\[
               Y=s v+B+s^{-1}C+O(s^{-2}),                           \tag{5}
\]
over a varying smooth part of \(\Gamma\). The expansion is obtained
by the implicit function theorem applied to (3) in \(Y/s,1/s\)
and the normalization \(Y_1/s=1\). In particular \(B_1=C_1=0\).
The branch at a given label is unique. One may work over the
function field of \(\Gamma\): some label among the finite twelve
must occur over its generic point, and that branch lies on the
closure of the corresponding moving fibre in \(U\).

### Why a plus label occurs

Suppose a moving irreducible curve component has **only minus**
points at infinity. Then \(Y_1+Y_2\) is constant on the component:
it has no pole in (5) at any point of the projective normalization.
Since \(t\ne t'\), equation (2) now makes \(l_P(Y)\) proportional
to \(Y_1-Y_2\) with a coefficient constant on this component.
Thus all its infinity directions have the same \(L_P(v)\),
and there can be only one by distinctness on the minus list.
The infinity section is simple, so this component has degree one.

For each fixed minus direction \(v=(1,-1,a,b)\) only finitely many
affine lines of that direction lie on \(F(Y)=D\).
Indeed set \(r=a^3=-b^3\ne0\), and parametrize such a line by
\(Y_i=v_i(s+h_i)\). Write
\(d=h_1-h_2,\ e=h_3-h_4,\ H=h_1+h_2,\ K=h_3+h_4\).
The quadratic and linear coefficients in \(s\) give
\[
                d+re=0,\qquad d(H-K)=-c(a+b).
\]
If \(d=0\) then \(e=0,\ c(a+b)=0\), so \(D=0\), impossible.
Translate \(s\) to set \(K=0\); then \(e,H\) are determined by \(d\).
The constant equation is
\[
     D=\tfrac14(1-r^{-2})d^3+
               3c\left(1-\frac{a-b}{2r}\right)d+
                          \frac{3c^2(a+b)^2}{4d}.
\]
After multiplication by \(d\) the coefficient \(-D\) of the
degree-one term cannot vanish. Thus there are finitely many lines.
Each line meeting the chart can be a fibre component for only one
pair of constant readings. This cannot supply a varying base curve.
We have proved that a plus direction \(v\) occurs; its distinct
conjugate \(w=\bar v\) also occurs because \(U\) and the reading
maps are defined over the reals.

## 3. The varying-difference test at a plus direction

Fix \(v=(1,1,a,b)\) as above. Write
\[
 D_Z=L_Z(v),\qquad N_Z=Z\cdot v^2,\qquad A_Z=2D_Z-S_Z N_Z .
\]
These are not integer level labels; \(D\) without subscript is
the fixed true score. If \(D_Z=0\) or \(N_Z=0\), the conjugate
equation holds as well since \(Z\) is real. Each such pair costs
\(O(n)\) possible \(Z\)'s by §5. Assume both nonzero.

Let \(h=t-t'\), and \(b_0=B_1-B_2\). The constant term of (2)
at \(P\), after division by \(l_P\), gives
\[
                       b_0=hD_P/(2d_P).
\]
For the other source, along (5) we have
\[
 t'_Z=sN_Z/D_Z+O(1),\qquad
 t_Z-t'_Z=d_Z b_0 A_Z/D_Z^2+O(s^{-1}).                              \tag{6}
\]
If \(h\) varies on \(\Gamma\), take \(h\) as local parameter.
The Jacobian of the two functions in (6) with respect to \(s,h\)
vanishes since their joint image lies on a curve. The leading
coefficient forces \(A_Z=0\), because \(N_Z,D_Z,d_Z\) and
\(db_0/dh\) are nonzero. Again both conjugate equations hold.

## 4. The nonzero constant difference is not lost

If \(h\) is a nonzero constant, take \(\xi=t'\) as parameter;
\(dt/d\xi=dt'/d\xi=1\). A dot denotes this derivative.
Now \(b_0\ne0\) is constant, \(\dot B_1=\dot B_2=0\).
The first corrections in (3) give
\[
       v^2\cdot\dot B=0,\qquad 2Pv\cdot\dot B=D_P .
\]
The two remaining entries are determined uniquely by simplicity.
Set
\[
    H_P=S_P/2+L_P(\dot B)/D_P,\quad
    E_Z=L_Z(\dot B),\quad J_Z=Zv\cdot\dot B .
\]
Because \(B_1+B_2\) has derivative zero, comparing the
\(s^0\) coefficient of (2) at \(P\) and differentiating gives
\(\dot C_1-\dot C_2=b_0 H_P\). In particular there is no dependence
on the *value* of the nonzero offset in the next test.

The constant term of \(t'_Z\) in (6) has derivative
\((2D_Z J_Z-N_Z E_Z)/D_Z^2\). This follows by dividing the
quadratic by the linear reading; \(\tau Z\) gives the displayed
same derivative because the first two entries of \(\dot B\)
vanish. By (2) the derivative of the \(s^{-1}\) coefficient of
\(t_Z-t'_Z\) is
\[
 \frac{d_Z b_0}{D_Z^3}
 \underbrace{\big[(2D_Z-S_ZN_Z)(H_P D_Z-E_Z)
                         -S_Z(2D_Z J_Z-N_Z E_Z)\big]}_{B_Z^*}.
\]
In the vanishing Jacobian with respect to \(s,\xi\) the
\(s\)-derivative of \(t_Z-t'_Z\) is \(O(s^{-2})\), while
\(\partial_s t'_Z=N_Z/D_Z+O(s^{-2})\). Hence \(B_Z^*=0\)
and its conjugate is zero. This step is needed even for a simple
fractional-linear relation of the original third parameters.

## 5. Checkable open conditions and the graph cost

For each pair of distinct plus labels \(v,w\) and each one of
\[
                   N_Z,\quad D_Z,\quad A_Z,\quad B_Z^*              \tag{7}
\]
take the two associated **top homogeneous parts in \(Z\)** and
\(F_3(Z)\). We require that these three forms have no common
projective zero on one of the planes
\[
                 Z_4=2Z_1+3Z_2+5Z_3,\qquad
                 Z_4=7Z_1+11Z_2+13Z_3.
\]
The choices may differ across pairs and types. In the top forms
replace \(D_Z,E_Z\) by \(Z^2\cdot v,Z^2\cdot\dot B\) respectively,
retaining \(c\) in \(D_P,H_P\). The degrees of the four tests
are \(1,2,2,4\).

The [exact finite certificate](../experiments/original_adjacent_source_jet.py)
uses \(p=433\), \(P=(2,432,10,23)\) for \(c=0\) and
\(P=(3,431,10,23)\) for \(c=1\). The plus points in both cases
have \((a,b)\) equal to
\[
 (152,202),(162,220),(274,194),(362,56),(389,163),(393,31);
\]
the minus points have
\[
 (65,368),(80,181),(115,369),(318,64),(353,252),(368,65).
\]
In each sign plane the conic with diagonal \(1,10,23\) is
smooth. The plus cubic is smooth, and the minus cubic splits
into lines, so neither contains this conic. The listed six
distinct intersections in each plane are therefore complete and
simple. Their first coordinates are nonzero, so the two signs
are disjoint there and the original quadric difference is simple
in the missing normal direction. The two linear-reading tests
and the minus distinctness are checked directly.

For each pair and type of degree \(d\), the three restricted
ternary forms times all complementary monomials span degree
\(2d+1\) (degrees \(3,d,d\) give this threshold). This proves
geometric emptiness, not merely absence of field-valued points.
In each example 59 of 60 tests pass on the first plane, the last
on the second. The simple points lift and all nonzero rank minors
persist in characteristic zero. For \(c\ne0\) scale the second
source by \(\sqrt c\) over the algebraic closure:
\(D_P\) scales by \(c\), \(\dot B,H_P\) by \(\sqrt c\), and the
top test \(B_Z^*\) by \(\sqrt c\); the others are unchanged.
These conditions are open on the finite cover labelling the
simple directions, with the bad locus descending to a proper
bounded-degree algebraic subset of source space.

For each good \(P\), each pair of tests just obtained, together
with \(F(Z)=D\), has affine dimension at most one: its infinity
locus is finite by the plane test. Thus there are \(O(n)\)
possible actual \(Z\)'s by bounded degree and one nonconstant
coordinate per curve. This is the asserted exceptional-partner
cost. Nonreal common surface components contribute real points
only on their intersections with their conjugates, hence on
bounded-degree curves. Components outside the actual open chart
are discarded. For all other partners there are \(O(n)\) common
actual targets. As in
[the full-source graph summation](original-source-plane-curve-jets.md#4-sum-the-original-graph)
this gives \(W_D^2\ll n m_D^3\) on a score class of size \(m_D\),
then \(W\lesssim n^{5/2}\sqrt T\) by Cauchy. All exceptional
roots and sources were paid separately as in §1.

## 6. Prime bank and limit of the conclusion

With bidegree at most \((d,e)\), \(d,e\ge1\), take all
\(j=(d+1)(e+1)\) bihomogeneous products of the original integral
reading pairs in §1. For independently chosen nonzero tests per
positive source and per prime, the average captured true count
over a bank of \(m\) primes is
\[
                   \lesssim n^{5/2}\sqrt T+T\,m^{-1/j}.
\]
Indeed (1) bounds the sum over sources of their actual maximum
rational hyperplane masses in these features. Apply the
[greedy determinant argument](../checkpoints/original-true-adjacent-curve-menu.md#3-the-moving-prime-version)
per source and sum. In particular at \(M\le n^{O(1)}\) a
fixed excess \(T\ge n^{5+\delta}\) rules out a subpower-sized
menu capturing a subpower fraction of the **full** stock at
typical \(p\asymp n\). The comparison remains to \(T\), not
to the smaller old-prime marked square or a signed total.
No inverse forcing cheap readings and no global fifth-scale
upper for the eighth moment is claimed.
