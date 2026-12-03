# C01 checkpoint — the 108-sheet three-edge decoder is generically irreducible, so one norm removes every Jacobian-exceptional sheet

**Status: PROVED decoder-field irreducibility, nonzero Jacobian norm, and
fixed-source exact-germ fibre on the generic three-edge path family. Scalar
eighth remains OPEN.**

Combine four existing inputs:

1. C06's three-edge decoder has crude residue degree
   \[
   2^2\,3^3=108;
   \]
2. C01's three-edge all-unity composite map has a nonzero six-by-six
   shape Jacobian
   \[
   \Delta_3;
   \]
3. C01's boundary/anchor augmented B03 theorem can avoid any nonzero
   bounded-degree polynomial in
   \[
   (X_0,X_3,X_2,D_1,Q_1,D_2,Q_2);
   \]
4. one fixed exact edge shape has only polynomially bounded / divisor-thin
   physical reconstruction.

The new point is that the 108 decoder choices are **not 108 unrelated
algebraic components** on the generic p-unit chart.

Over the generic code function field, the decoder is an irreducible tower
of degrees
\[
\boxed{2\cdot2\cdot3\cdot3\cdot3=108.}
\tag{1}
\]

Therefore \(\Delta_3\), viewed as an element of the decoder field, is either
zero on the whole generic path variety or nonzero on every algebraic sheet.
The explicit full-rank same-level path from the preceding checkpoint rules
out the first case.

Hence the field norm
\[
\boxed{
\mathcal N_{\Delta}
=
\operatorname{Norm}(\Delta_3)
}
\tag{2}
\]
is a nonzero bounded-degree rational function of the seven base code
variables.  After denominators are cleared, it becomes one nonzero
polynomial.

Avoiding
\[
\mathcal N_{\Delta}=0
\]
therefore puts **all 108 decoder realizations simultaneously** in the
three-edge full-rank locus.

On that retained family, fixing only the source graph root \(X_0\) and one
exact three-edge composite germ leaves \(O_P(1)\) residue paths and
\(M^{o(1)}\) physical paths, even though the target boundary and middle
anchor are allowed to vary.

This is the first exact path-germ colour with a two-sided locally bounded
physical fibre at the three-edge block scale.

---

## 1. Normalize the cubic

Over characteristic zero or a retained good prime \(p>3\), make the usual
affine change and write
\[
P(Z)=Z^3+\kappa Z+\text{constant}.
\]

The additive constant cancels from every difference.

Work over the rational-function base
\[
K_0
=
\overline{k}
(X_0,X_3,X_2,D_1,Q_1,D_2,Q_2),
\tag{3}
\]
where the bar denotes an algebraic closure of the constant field.

All p-unit denominators are inverted.

The two signed exact edge levels
\[
t_1,t_2,t_3
\]
are fixed nonzero constants.

---

## 2. Each refined turn is a genuine quadratic extension

For one turn
\[
(d,c)
\]
with
\[
D=P(d)-P(c),
\qquad
Q=P[d,c],
\]
put
\[
h=d-c=\frac DQ.
\]

Since
\[
d=c+h,
\]
the divided-difference equation is
\[
\boxed{
3c^2+3hc+h^2+\kappa-Q=0.
}
\tag{4}
\]

Its discriminant is
\[
\Delta_{\rm turn}
=
12(Q-\kappa)-3h^2
=
\frac{
12Q^2(Q-\kappa)-3D^2
}{Q^2}.
\tag{5}
\]

The numerator
\[
12Q^2(Q-\kappa)-3D^2
\]
is not a square in
\[
\overline{k}(D,Q).
\]

Indeed, viewed as a quadratic polynomial in \(D\), a square would have to
be the square of a linear rational function in \(D\).  The vanishing cross
term then forces one of its two coefficients to vanish, which cannot
produce simultaneously the nonzero \(D^2\) term and the factor
\[
Q-\kappa
\]
to odd order.

Equivalently, over \(\overline{k}(Q)\) the two roots in \(D\) require
\[
\sqrt{Q-\kappa},
\]
which is not rational in \(Q\).

Thus (4) is irreducible and gives a quadratic extension.

The two turn quadratics use the disjoint transcendental pairs
\[
(D_1,Q_1),
\qquad
(D_2,Q_2).
\]
The second discriminant remains nonsquare after adjoining the first turn:
the first extension is algebraic over variables disjoint from
\((D_2,Q_2)\).

Hence the joint turn field has degree
\[
\boxed{4}
\tag{6}
\]
over \(K_0\).

Choose one root on each turn and denote the resulting fixed companions by
\[
(d_1,c_2),
\qquad
(d_2,c_3).
\]

---

## 3. Generic translated-cubic irreducibility lemma

We use the following elementary lemma repeatedly.

### Lemma

Let \(F\) be any field of characteristic different from \(2,3\), let
\[
P(Z)=Z^3+\kappa Z+\text{constant},
\]
let \(Y\) be transcendental over \(F\), and let
\[
U\in F^\times.
\]

Then
\[
\boxed{
P(Z)-P(Y)-U
}
\tag{7}
\]
is irreducible in \(F(Y)[Z]\).

### Proof

It has degree three in \(Z\).  If reducible, it has a root
\[
R(Y)\in F(Y).
\]

Then
\[
P(R(Y))-P(Y)=U.
\tag{8}
\]

Comparing degrees as rational maps on \(\mathbf P^1\) gives
\[
3\deg R=3,
\]
so
\[
\deg R=1.
\]

If \(R\) had a finite pole, \(P(R)\) would have a finite pole not present in
\(P(Y)+U\).  Hence
\[
R(Y)=mY+n
\]
is affine.

Comparing the \(Y^3\) coefficient in (8) gives
\[
m^3=1.
\]
The \(Y^2\) coefficient gives
\[
n=0.
\]

If \(\kappa\ne0\), the \(Y\) coefficient then gives
\[
m=1.
\]
If \(\kappa=0\), any cube root \(m\) still satisfies
\[
P(mY)-P(Y)=0.
\]

In every case the left side of (8) is zero, contradicting
\[
U\ne0.
\]

So (7) is irreducible. \(\square\)

---

## 4. Recover the middle graph root: a cubic extension

The middle physical edge is
\[
e_2=(X_1,X_2,c_2,d_2)
\]
and satisfies
\[
P(X_1)-P(X_2)-P(c_2)+P(d_2)=t_2.
\]

Thus
\[
\boxed{
P(X_1)-P(X_2)
=
U_2
:=
t_2+P(c_2)-P(d_2).
}
\tag{9}
\]

The element \(U_2\) is nonzero in the generic turn field: it depends on the
two independent turn extensions and is not the zero rational function.

The variable \(X_2\) is transcendental over that turn field.

Apply the lemma with
\[
Y=X_2,\qquad U=U_2.
\]
Then (9) gives an irreducible cubic extension:
\[
\boxed{
[K_0(\text{turns},X_1):K_0(\text{turns})]=3.
}
\tag{10}
\]

---

## 5. Recover the first outer companion: another cubic extension

The first edge gives
\[
P(X_0)-P(X_1)-P(c_1)+P(d_1)=t_1.
\]

Therefore
\[
\boxed{
P(c_1)-P(X_0)
=
U_1
:=
-P(X_1)+P(d_1)-t_1.
}
\tag{11}
\]

Here \(X_0\) is still a base transcendental independent of the coefficient
field generated by the turns and \(X_1\).

The element \(U_1\) is not identically zero.

The translated-cubic lemma gives another degree-three extension:
\[
\boxed{
[c_1\text{ extension}]=3.
}
\tag{12}
\]

---

## 6. Recover the final outer companion: the third cubic extension

The final edge is
\[
e_3=(X_2,X_3,c_3,d_3)
\]
with
\[
P(X_2)-P(X_3)-P(c_3)+P(d_3)=t_3.
\]

Hence
\[
\boxed{
P(d_3)-P(X_3)
=
U_3
:=
t_3-P(X_2)+P(c_3).
}
\tag{13}
\]

The variable \(X_3\) is independent over the field already constructed,
and \(U_3\) is not the zero rational function.

Again the translated-cubic lemma applies, giving degree three.

Combining Sections 2, 4, 5, 6:
\[
\boxed{
[L:K_0]
=
2^2\,3^3
=
108,
}
\tag{14}
\]
where \(L\) is the generic full three-edge decoder field.

In particular the generic decoder cover is irreducible.

The numerical bound \(108\) from C06 is therefore the actual generic field
degree, not merely a union bound over unrelated components.

---

## 7. The three-edge Jacobian is a nonzero element of the decoder field

The shape variables
\[
(B_i,L_i),\qquad i=1,2,3,
\]
are rational functions of the decoded physical path roots on the clean
nonzero-gap chart.

Therefore
\[
\Delta_3(B_1,L_1,B_2,L_2,B_3,L_3)
\]
is an element of \(L\).

The preceding C01 three-edge checkpoint constructs an algebraic same-level
three-edge path at which
\[
\Delta_3\ne0.
\]

All p-unit / clean inequalities are Zariski-open conditions, and the scale
choices in that construction may be made away from their finitely many
zero loci.

Thus
\[
\boxed{
\Delta_3\ne0
\quad\text{as an element of }L.
}
\tag{15}
\]

Since \(L/K_0\) is a field extension, multiplication by a nonzero element is
injective.  Therefore its field norm is nonzero:
\[
\boxed{
\mathcal N_{\Delta}
=
\operatorname{Norm}_{L/K_0}(\Delta_3)
\ne0.
}
\tag{16}
\]

After clearing the fixed p-unit denominators,
\[
\mathcal N_\Delta
\]
becomes a nonzero bounded-degree polynomial in
\[
(X_0,X_3,X_2,D_1,Q_1,D_2,Q_2).
\tag{17}
\]

Its degree is an absolute constant depending only on the fixed cubic and
the fixed path length three.

---

## 8. One avoidance condition makes every decoder sheet full-rank

If
\[
\mathcal N_\Delta\ne0
\]
at one base code value, none of the 108 conjugate decoder values of
\[
\Delta_3
\]
can vanish, because the norm is their product with multiplicity.

Therefore
\[
\boxed{
\mathcal N_\Delta\ne0
\Longrightarrow
\Delta_3\ne0
\text{ on every decoder realization above that code.}
}
\tag{18}
\]

C01's boundary/anchor augmented avoidance theorem applies to the single
nonzero polynomial (17).

Hence the B03 root-private three-edge family may be chosen at the original
exponent
\[
n^{1+3\gamma-o(1)}
\]
while imposing (18) on every retained path.

There is no exceptional decoder branch left to classify on this generic
family.

---

## 9. Fixing one source root and one exact composite germ gives finite path
fibre

Now fix the source graph root
\[
X_0.
\]

Consider the physical three-edge path variety with the three exact nonzero
levels fixed.

Its dimension is six.

The projection to the six edge-shape coordinates
\[
(B_1,L_1,B_2,L_2,B_3,L_3)
\tag{19}
\]
has finite generic fibre.

Indeed, once \(X_0\) and the six shapes are fixed:

1. the first graph scale \(r_1=X_1-X_0\) satisfies one nonzero bounded-degree
   exact-level polynomial, so has \(O_P(1)\) choices;
2. then \(X_1\) is fixed;
3. the second scale \(r_2=X_2-X_1\) again has \(O_P(1)\) choices;
4. then \(X_2\) is fixed;
5. the third scale \(r_3=X_3-X_2\) has \(O_P(1)\) choices;
6. every companion root is then determined by its shape.

The polynomial at scale zero has level zero, while \(t_i\ne0\), so no scale
polynomial is identically zero.

Thus
\[
\boxed{
\text{fixed }X_0+\text{fixed six shapes}
\Longrightarrow
O_P(1)\text{ residue paths.}
}
\tag{20}
\]

On the retained
\[
\Delta_3\ne0
\]
locus, C01's six-jet map
\[
(B_1,L_1,B_2,L_2,B_3,L_3)
\mapsto
(c_2,c_5,c_8,c_{11},c_{14},c_{17})
\]
has finite algebraic fibre.

Combining with (20):
\[
\boxed{
\text{fixed source }X_0
+
\text{fixed six-jet}
\Longrightarrow
O_P(1)\text{ residue three-edge paths.}
}
\tag{21}
\]

A prescribed **exact composite germ** fixes its six-jet, so
\[
\boxed{
\text{fixed source }X_0
+
\text{fixed exact three-edge germ}
\Longrightarrow
O_P(1)\text{ residue paths}
}
\tag{22}
\]
on the norm-avoided family.

At the physical integer scale, the fixed-length exact-lift cost is only
\(M^{o(1)}\):
\[
\boxed{
\#\{\text{physical three-edge paths from one source with one prescribed
exact composite germ}\}
\le M^{o(1)}.
}
\tag{23}
\]

By reversing paths, the same theorem holds with the target graph root fixed.

Thus the exact three-edge composite germ is a **two-sided locally
\(M^{o(1)}\)-bounded path colour**.

---

## 10. Consequence and successor

The original physical edge graph has
\[
n^{1+\gamma-o(1)}
\]
edges after hard-level pruning.  Its root-private three-edge path family has
the B03 scale
\[
n^{1+3\gamma-o(1)}.
\]

After the single norm avoidance, each exact three-edge germ occurs only
subpower many times through any fixed source or fixed target.

This is the path-level analogue of an ordinary proper/rainbow edge colour.

The next combinatorial task is to exploit it without losing internal-root
control:

> compress generic three-edge paths to coloured superedges between their
> graph boundaries, retain the two-sided locally bounded exact-germ colour,
> and either extract a common-boundary super-theta with distinct exact block
> germs or show that internal-root reuse forces the already-light
> shared-root/two-port budgets.

No global STATUS.md or HANDOFF.md edit is made.
