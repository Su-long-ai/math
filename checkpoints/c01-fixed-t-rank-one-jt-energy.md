# C01 checkpoint — fixed-exact-level rank-one endpoint energy is \(n^{-2}J_t\)

**Status: PROVED weighted rank-one refinement. Scalar eighth remains OPEN.**

C01's rank-one anti-diagonal refactor removes the local fixed-endpoint fan
and leaves the one-transition positive energy
\[
\mathcal E
=
\sum_{(U,V)\ {\rm retained}}
\frac{|B(U)|^2}{N_{g(U,V)}^2},
\qquad
B(a,b)=w_aw_b,
\qquad
\sum_x|w_x|^2\le1,\quad |w_x|^2\le n^{-1}.
\]

The previous global estimate summed rows before using the exact translation
and obtained only \(\mathcal E\ll n^{o(1)}\).

At one fixed nonzero exact level \(t\), the true translation graph supplies
a stronger bound:
\[
\boxed{
\mathcal E_t
\ll
M^{o(1)}\,n^{-2}J_t,
\qquad
J_t
:=
\sum_g\frac{C_g(t)}{N_g^2}.
}
\tag{1}
\]

In particular, since
\[
C_g(t)\le M^{o(1)}N_g,
\]
\[
J_t\le M^{o(1)}
\sum_{g:C_g(t)>0}\frac1{N_g}
=
M^{o(1)}H_p(t),
\]
so
\[
\boxed{
\mathcal E_t
\ll
M^{o(1)}n^{-2}H_p(t).
}
\tag{2}
\]

Thus the C01 rank-one route and the C03/C06 harmonic-row/two-port route are
not separate obstructions: they are two views of the same fixed-level load,
with \(J_t\) the sharper quantity before the fixed-translation partner bound
is discarded.

---

## 1. Exact row translation graph

Fix one first prime \(p\), one original score row \(g\), and one nonzero
exact translation \(t\).

Let
\[
\mathcal R_g
=
\{c=(x,y):P(x)-P(y)\equiv g\pmod p\},
\qquad
N_g=|\mathcal R_g|.
\]

Define the directed exact-\(t\) graph
\[
\mathcal G_{g,t}
\subset
\mathcal R_g\times\mathcal R_g
\]
by
\[
c\to c'
\iff
\omega(c)-\omega(c')=t.
\tag{3}
\]

Its edge count is exactly
\[
|\mathcal G_{g,t}|=C_g(t).
\tag{4}
\]

Fix one source chord \(c\).  Then \(\omega(c')=\omega(c)-t\) is one exact
integer cubic-difference target.  The binary cubic-difference divisor
theorem gives
\[
\deg_+(c)\le D,\qquad D=M^{o(1)}.
\tag{5}
\]
The same argument backwards gives
\[
\deg_-(c')\le D.
\tag{6}
\]

So the adjacency operator
\[
A_{g,t}:\ell^2(\mathcal R_g)\to\ell^2(\mathcal R_g)
\]
satisfies
\[
\boxed{
\|A_{g,t}\|_{2\to2}\le D.
}
\tag{7}
\]

---

## 2. Rank-one alternate coefficient on one row

Write
\[
c=(x,y),\qquad c'=(x',y').
\]
Under the alternate C01 pairing, the moving pair vertex is
\[
U=(x,y').
\]
Put
\[
q_z:=|w_z|^2.
\]
Then
\[
|B(U)|^2=q_xq_{y'}.
\tag{8}
\]

Therefore the exact-\(t\), row-\(g\) contribution to the one-transition
energy is
\[
\boxed{
\mathcal E_{t,g}
=
\frac1{N_g^2}
\sum_{c\to c'\ {\rm in}\ \mathcal G_{g,t}}
q_{x(c)}q_{y(c')},
}
\tag{9}
\]
after harmless support deletions.

Define vectors on the chord vertices
\[
a(c)=q_{x(c)}\,1_{\{\deg_+(c)>0\}},
\]
\[
b(c')=q_{y(c')}\,1_{\{\deg_-(c')>0\}}.
\]
Then
\[
N_g^2\mathcal E_{t,g}
\le
\langle a,A_{g,t}b\rangle.
\tag{10}
\]

By (7),
\[
N_g^2\mathcal E_{t,g}
\le
D\|a\|_2\|b\|_2.
\tag{11}
\]

---

## 3. Exact-\(t\) support turns the root cap into \(C_g(t)\)

The A01 cleaned score row is a partial permutation on physical roots:
a root occurs at most once in either endpoint role inside one row.

The number of source chords with positive exact-\(t\) degree is at most the
number of exact-\(t\) edges:
\[
\#\{c:\deg_+(c)>0\}\le C_g(t).
\tag{12}
\]
Similarly
\[
\#\{c':\deg_-(c')>0\}\le C_g(t).
\tag{13}
\]

Since
\[
0\le q_z\le n^{-1},
\]
\[
q_z^2\le n^{-2}.
\]
Hence
\[
\boxed{
\|a\|_2^2
\le
\frac{C_g(t)}{n^2},
\qquad
\|b\|_2^2
\le
\frac{C_g(t)}{n^2}.
}
\tag{14}
\]

Substituting into (11),
\[
N_g^2\mathcal E_{t,g}
\le
D\frac{C_g(t)}{n^2}.
\]
Therefore
\[
\boxed{
\mathcal E_{t,g}
\le
M^{o(1)}
\frac{C_g(t)}{n^2N_g^2}.
}
\tag{15}
\]

This is stronger than the old rowwise
\[
\mathcal E_g\le n^{-2},
\]
because the exact level has replaced the full row population \(N_g\) by the
actual translation count \(C_g(t)\).

---

## 4. Sum the original rows

Summing (15) over the genuine original rows gives
\[
\begin{aligned}
\mathcal E_t
&=
\sum_g\mathcal E_{t,g}\\
&\le
M^{o(1)}n^{-2}
\sum_g\frac{C_g(t)}{N_g^2}.
\end{aligned}
\]

Thus
\[
\boxed{
\mathcal E_t
\le
M^{o(1)}n^{-2}J_t.
}
\tag{16}
\]

No crossed-row population is introduced.

No exact-\(t\) endpoint-copy map is introduced either: the exact level is
used as an edge restriction inside the original row translation graph.

---

## 5. Harmonic-row corollary

A01's fixed-translation partner theorem gives
\[
C_g(t)\le M^{o(1)}N_g.
\tag{17}
\]

Hence
\[
J_t
=
\sum_g\frac{C_g(t)}{N_g^2}
\le
M^{o(1)}
\sum_{g:C_g(t)>0}\frac1{N_g}
=
M^{o(1)}H_p(t).
\tag{18}
\]

Combining with (16),
\[
\boxed{
\mathcal E_t
\le
M^{o(1)}n^{-2}H_p(t).
}
\tag{19}
\]

C06's A08 stress is therefore fully compatible: \(H_p(t)\) itself may be
linear on a matching family, but the rank-one energy also carries the
\(n^{-2}\) root-coefficient factor.

---

## 6. Global summation explains the old \(O(1)\) barrier

For one row,
\[
\sum_tC_g(t)
\le
N_g^2.
\]
Therefore
\[
\sum_tJ_t
=
\sum_g
\frac1{N_g^2}
\sum_tC_g(t)
\le
\#\{g:N_g>0\}
\le
n^{2+o(1)}.
\tag{20}
\]

Summing (16) over all exact levels only yields
\[
\sum_t\mathcal E_t
\le
M^{o(1)},
\tag{21}
\]
which is exactly the global \(O(1)\) barrier in the previous rank-one
checkpoint.

So (16) does not hide the missing global \(n^{-1}\): it identifies the
precise fixed-level statistic whose aggregate still needs signed/structural
saving.

---

## 7. Relation to the current hard-level ledger

The same
\[
J_t=\sum_g\frac{C_g(t)}{N_g^2}
\]
already appears as the center-state \(\ell^2\) mass in C03/C04/C08's
two-port operator.

Thus the current two major approaches share the identical fixed-level
quantity:

- C01 rank-one endpoint energy:
  \[
  \mathcal E_t\ll n^{-2+o(1)}J_t;
  \]
- two-port center-state norm:
  \[
  \sum_R\frac1{N_{g(R)}^2}=J_t.
  \]

This is useful structurally: a future saving in \(J_t\) or its synthesis
cannot be counted independently in the two arguments.

---

## 8. What remains

Pointwise control of \(J_t\) is not enough globally, and replacing it by
\(H_p(t)\) only weakens the statement.

The remaining legitimate targets are:

1. a signed average in \(t\), row color, or genuine B09 phase before the
   sum in (20);
2. a weighted theorem coupling \(J_t\) to the row-normalized mass
   \[
   S_p(t)=\sum_g\frac{C_g(t)}{N_g}
   =n^2W_p(t);
   \]
3. on a supercritical fixed level, use C06's matching/cycle inverse rather
   than seek a pointwise subpower bound for \(H_p(t)\).

The sharp matching control must remain allowed.

No global STATUS.md or HANDOFF.md edit is made.
