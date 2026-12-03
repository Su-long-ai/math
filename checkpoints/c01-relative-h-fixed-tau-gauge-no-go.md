# C01 checkpoint — the genuine relative-H modulation is not a vertex gauge even at fixed exact level and fixed native score shift

**Status: PROVED clean physical fixed-\((t,\tau)\) gauge no-go. Scalar eighth remains OPEN.**

The preceding checkpoint proves that a centered native angular row book does
not automatically survive a later relative-\(H\) projection.  A possible
escape would be that, after exact-level and native-score-shift localization,
the physical additive voltage itself is only a source/target diagonal gauge:
\[
H(q,d)=\alpha(q)+\beta(d).
\]
Then \(e_p(\xi H)\) could be inserted before row synthesis without changing
any operator norm.

This checkpoint disproves that possibility on a fully live physical
\(2\times2\) grid.

There is a good prime
\[
p=59\equiv 11\pmod{12},
\]
four pairwise endpoint-disjoint conditional records
\[
q_1,q_2,d_1,d_2,
\]
all on one root-injective residue core, such that:

- \(q_1,q_2\) lie in the same original row \(g=4\);
- \(d_1,d_2\) lie in the same original row \(h=43\);
- all four records have the same exact nonzero level
  \[
  t=57820=980\cdot 59;
  \]
- the two source native pair-score values are both \(C_q=11\);
- the two target native pair-score values are both \(C_d=45\);
- hence every cross cell has the same genuine native score shift
  \[
  \tau=C_d-C_q=34\pmod{59};
  \]
- nevertheless the true graph-voltage matrix has nonzero additive rectangle
  curl.

Therefore the relative-\(H\) modulation is genuinely edge-attached even
after fixing the two exact coordinates already supplied by the scalar
inverse.

---

## 1. The four physical records

Work with
\[
P(X)=X^3+X.
\]

Take
\[
\begin{aligned}
q_1&=((7,29),(21,45)),\\
q_2&=((34,38),(9,42)),\\
d_1&=((40,16),(27,26)),\\
d_2&=((51,13),(43,19)).
\end{aligned}
\tag{1}
\]

For a record
\[
r=((x,y),(x',y'))
\]
write
\[
D_1=P(x)-P(y),\qquad
D_2=P(x')-P(y'),
\]
\[
g(r)=D_1\pmod p,\qquad
t(r)=D_1-D_2,
\]
and use the native A01 pair-score
\[
C(r)=P(x)+P(y')\pmod p
     =P(y)+P(x')\pmod p.
\]

Exact evaluation gives

\[
\begin{array}{c|r|r|c|r|c}
r&D_1&D_2&g(r)&t(r)&C(r)\\
\hline
q_1&-24068&-81888&4&57820&11\\
q_2&-15572&-73392&4&57820&11\\
d_1& 59928&  2108&43&57820&45\\
d_2&130492& 72672&43&57820&45
\end{array}
\tag{2}
\]

Thus every one of the four cross pairs
\[
(q_i,d_j)
\]
belongs to the same exact-level / same-native-shift cell
\[
\boxed{
t=57820,\qquad \tau=34.
}
\tag{3}
\]

---

## 2. Clean support

The sixteen physical roots are
\[
7,29,21,45,\;
34,38,9,42,\;
40,16,27,26,\;
51,13,43,19.
\]

They are pairwise distinct.

Their \(P\)-values modulo \(59\) are respectively
\[
55,51,19,15,\;
44,40,30,26,\;
25,41,4,20,\;
11,27,18,34,
\]
also pairwise distinct.

Hence the whole fixture lies on one root-injective first-prime core.
Every cross cell has eight distinct physical endpoints.

No repeated-root or residue-collision branch is being used.

---

## 3. Midpoint-gap coordinates

For a chord \((x,y)\), write
\[
m=\frac{x+y}{2},\qquad j=x-y
\]
in \(\mathbf F_{59}\).

The two chord coordinates of the four records are

\[
\begin{array}{c|c|c}
r&(m,j)&(n,s)\\
\hline
q_1&(18,37)&(33,35)\\
q_2&(36,55)&(55,26)\\
d_1&(28,24)&(56,1)\\
d_2&(32,38)&(31,24).
\end{array}
\tag{4}
\]

For a source
\[
q=(m,j;n,s)
\]
in row \(g\), and a target
\[
d=(u,r;v,t)
\]
in row \(h\), use the genuine relative graph voltage
\[
\boxed{
H(q,d)
=
(g-h)
\left[
\frac{u-m}{j-r}
-
\frac{v-n}{s-t}
\right].
}
\tag{5}
\]

All four denominators in every cross cell are nonzero.

Here
\[
g-h=4-43=20\pmod{59}.
\]

Direct evaluation gives
\[
\boxed{
\bigl(H(q_i,d_j)\bigr)_{i,j}
=
\begin{pmatrix}
12&24\\
42&34
\end{pmatrix}.
}
\tag{6}
\]

---

## 4. Nonzero rectangle curl

If \(H\) were a source/target additive gauge on this fixed-\((t,\tau)\)
cell,
\[
H(q,d)=\alpha(q)+\beta(d),
\tag{7}
\]
then every \(2\times2\) rectangle would have zero curl:
\[
H_{11}-H_{12}-H_{21}+H_{22}=0.
\]

But for (6),
\[
\boxed{
12-24-42+34
=
-20
=
39
\not\equiv0\pmod{59}.
}
\tag{8}
\]

Therefore no functions \(\alpha,\beta\) can satisfy (7) even on this clean
four-cell physical grid.

---

## 5. Multiplicative statement for the actual additive character

Fix any nonzero additive frequency
\[
\xi\in\mathbf F_{59}^\times.
\]

If the voltage modulation were a diagonal unitary gauge,
\[
e_{59}\!\bigl(\xi H(q,d)\bigr)
=
u_\xi(q)\,v_\xi(d),
\tag{9}
\]
then the multiplicative rectangle ratio would be one:
\[
e_{59}\!\left(
\xi(H_{11}-H_{12}-H_{21}+H_{22})
\right)
=1.
\]

Equation (8) gives
\[
\xi\cdot39\ne0\pmod{59}
\]
for every \(\xi\ne0\), so
\[
\boxed{
e_{59}(\xi H)
\text{ is not a source/target diagonal gauge for any }
\xi\ne0.
}
\tag{10}
\]

Thus the genuine relative-\(H\) transform changes the middle operator
nontrivially; it cannot be commuted into the fixed-\((\chi_*,\tau_*)\)
angular book merely as left/right unitary phases.

---

## 6. Consequence for the projection-order frontier

The exact scalar native nonprincipal block already localizes to one
\[
(\chi_*,\tau_*).
\]

Exact record level \(t\) is also a legitimate Fourier coordinate, by C05's
row-carry commutation theorem.

The present fixture shows that after **both** of those legitimate
localizations, the graph voltage remains a genuinely nonseparable edge
coordinate.

Therefore the route

\[
\text{fixed }(\chi_*,\tau_*,t)
\quad\Longrightarrow\quad
\text{insert }e_p(\xi H)\text{ as a harmless gauge}
\]

is false.

This strengthens the earlier projection-order no-go:

1. post hoc relative-\(H\) projection can lose the full angular-book factor;
2. the same \(H\) phase is not secretly a vertex gauge after fixed
   \((t,\tau)\).

A successful closure now has to estimate the **joint nonseparable kernel**
with the native character and physical voltage present simultaneously, or
derive a new physical carrier on which one of them becomes a deterministic
function of already-retained state.

No second projector or character refund is available.

No global STATUS.md or HANDOFF.md edit is made.
