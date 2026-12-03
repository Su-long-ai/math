# C01 checkpoint — a formal synchronized CRT Latin–Sidon model saturates every current combinatorial low-doubling constraint

**Status: PROVED sharpness / route-termination model for purely combinatorial CRT-score arguments. Scalar eighth remains OPEN; the next input must use the actual cubic one-port map \((\zeta,\nu)\), not only score/lift bookkeeping plus abstract low doubling.**

The current terminal inverse has reached the following structure on one
synchronized strip:

- one common literal nonzero level \(h\);
- one fixed top p-row and one fixed bottom p-row;
- distinct q-columns;
- one exact CRT lift sequence;
- distinct exact upper scores \(S_j\) and lower scores \(S_j-h\);
- a one-port physical label set of size \(K^{1-o(1)}\) with subpower
  quotient doubling;
- near-\(K\) many critical group shifts, each supporting a near-\(K\)
  translated matching;
- unless the exact-score set is Branch-I low-doubling, those matchings are
  polynomially rainbow in literal exact score difference.

This checkpoint shows that **all of that structure is simultaneously
compatible at the abstract CRT-score level**.

There is an explicit Latin–Sidon model with

\[
K=q
\]

for a prime \(q\), in which

1. the synchronized exact-score/lift identities hold exactly;
2. the upper exact-score set has essentially minimal additive energy;
3. the label set is an actual subgroup of
   \[
   G_q=\mathbf F_q\times\mathbf F_q^\times;
   \]
4. every group shift has a perfect translated matching of size \(K\);
5. on every such matching all literal exact score differences are distinct;
6. the same statement holds simultaneously on the companion port with the
   inverse group shift.

Therefore no theorem using only

- common literal \(h\);
- fixed p-row residues;
- q-column distinctness;
- the CRT decomposition \(S_j=a+b_j+pq\ell_j\);
- root/record privacy as an abstract injectivity condition;
- point-fibre bounds;
- BSG / approximate-group structure;
- and matching/cycle bookkeeping

can rule out the current terminal pattern.

The missing ingredient is precisely the **realizability of the assigned
group labels by the genuine cubic rational map**
\[
\text{physical outer record}\longmapsto(\zeta,\nu).
\]

---

## 1. Formal synchronized CRT score strip

Let \(p\ne q\) be odd primes and put
\[
K=q.
\]

Choose one top p-row residue \(c\), one bottom p-row residue \(d\), and choose
a nonzero integer
\[
h=qH
\]
with
\[
h\equiv c-d\pmod p.
\tag{1}
\]

This is always possible because \(q\) is invertible modulo \(p\).

Choose an integer \(a\equiv c\pmod p\).

For
\[
j=0,1,\dots,q-1
\]
put
\[
b_j=pj
\tag{2}
\]
and
\[
\ell_j=2^j.
\tag{3}
\]

Define the upper exact scores
\[
\boxed{
S_j=a+b_j+pq\,\ell_j
=
a+pj+pq\,2^j
}
\tag{4}
\]
and lower exact scores
\[
\boxed{
S_j'=S_j-h.
}
\tag{5}
\]

Then:

- \(S_j\equiv c\pmod p\) for every \(j\);
- \(S_j'\equiv d\pmod p\) for every \(j\);
- \(S_j-S_j'=h\) literally for every \(j\);
- since \(q\mid h\), upper and lower scores have the same q-column;
- the q-columns are distinct because
  \[
  S_j\equiv a+pj\pmod q
  \]
  and multiplication by \(p\) permutes \(\mathbf F_q\).

Thus (4)--(5) have exactly the same synchronized CRT form used in the real
strip:
\[
S_j=a_i+b_j+pq\ell_j,
\qquad
S_j'=a_i'+b_j+pq\ell_j
\]
with one common lift sequence.

---

## 2. The exact upper scores are Sidon in differences

Take two ordered pairs
\[
0\le j<j+m\le q-1,
\qquad
0\le j'<j'+m'\le q-1.
\]

From (4),
\[
\frac{S_{j+m}-S_j}{p}
=
m+q\,2^j(2^m-1).
\tag{6}
\]

Suppose
\[
S_{j+m}-S_j
=
S_{j'+m'}-S_{j'}.
\tag{7}
\]

Reduce (6) modulo \(q\). Since
\[
1\le m,m'\le q-1,
\]
we obtain
\[
m=m'.
\]

Then (6)--(7) give
\[
2^j(2^m-1)=2^{j'}(2^m-1),
\]
hence
\[
j=j'.
\]

So every positive exact difference occurs once. Negative differences are
their negatives and are also unique.

Therefore, writing
\[
r_T=\#\{(i,j):S_j-S_i=T\},
\]
we have
\[
r_0=q,
\qquad
r_T\le1\quad(T\ne0).
\tag{8}
\]

Consequently
\[
\boxed{
E_{\mathbf Z}(S)
=
\sum_T r_T^2
=
q^2+q(q-1)
=
2K^2-K.
}
\tag{9}
\]

This is essentially the minimum possible ordered additive energy. In
particular it is maximally far from the Branch-I
\[
K^{3-o(1)}
\]
regime.

The lower scores \(S_j-h\) have exactly the same difference table.

---

## 3. Assign a perfect low-doubling one-port label set

Use the subgroup
\[
A
=
\mathbf F_q\times\{1\}
\le
G_q.
\]

For the anchor left port assign
\[
\ell_0(j)=(j,1),
\tag{10}
\]
and for the partner left port assign
\[
\ell_f(j)=(j,1).
\tag{11}
\]

Then
\[
L=\{\ell_0(j):0\le j<q\}=A
\]
has
\[
\boxed{
|L|=K,
\qquad
|LL^{-1}|=K.
}
\tag{12}
\]

Thus the quotient doubling is exactly one.

For every
\[
a=(t,1)\in A,
\]
the relation
\[
\ell_0(i)\ell_f(j)^{-1}=a
\]
is simply
\[
i-j\equiv t\pmod q.
\]

It is a perfect matching of the two \(K\)-element leaf copies. Hence
\[
\boxed{
A_f(a)=K
\quad\text{for every }a\in A.
}
\tag{13}
\]

So the critical shift menu has the maximum possible size
\[
|\mathcal A_f|=K.
\]

---

## 4. Every fixed group shift is rainbow in literal exact carry

Fix
\[
a=(t,1).
\]

Its matching consists of the \(q\) ordered pairs
\[
(i,j)
\quad\text{with}\quad
i-j\equiv t\pmod q.
\]

For two distinct matching edges, the ordered index pairs are different.
By the Sidon-difference property (8), their literal exact score differences
\[
S_i-S_j
\]
are different, except for the harmless orientation convention at \(t=0\).

For nonzero \(t\),
\[
\boxed{
\#\{S_i-S_j:i-j\equiv t\pmod q\}
=
K.
}
\tag{14}
\]

Thus **every** nonzero critical group shift supports a perfect matching whose
literal exact carry colour is completely rainbow.

This simultaneously saturates the broad-\(a\) conclusion and the
low-score-energy multicarry conclusion from the preceding C01 checkpoints.

---

## 5. Simultaneous companion-port saturation

Define the right-port labels by
\[
\rho_0(j)=(-j,1),
\qquad
\rho_f(j)=(-j,1).
\tag{15}
\]

For the same
\[
a=(t,1),
\]
the inverse-shift relation
\[
\rho_0(u)\rho_f(v)^{-1}=a^{-1}
\]
is again
\[
u-v\equiv t\pmod q.
\]

Hence
\[
\boxed{
B_f(a)=K
\quad\text{for every }a\in A,
}
\tag{16}
\]
and each right matching is also completely rainbow in literal exact score
difference.

Therefore the **same** \(K\)-element shift menu controls two companion
low-doubling carriers, exactly as in the terminal CP73/C01 inverse.

For every \(a\), the left/right Cartesian product realizes
\[
K^2
\]
double-correspondence witness tuples and
\[
K^2
\]
distinct translation pairs \((U,V)\), apart from the \(O(K)\) record-collision
deletions.

---

## 6. The model already includes the exact lift-jump bookkeeping

From (4),
\[
S_j=a+pj+pq\,2^j.
\]

Thus for one ordered pair \((i,j)\),
\[
S_i-S_j
=
p(i-j)
+
pq(2^i-2^j).
\tag{17}
\]

At fixed native q-column difference
\[
i-j\pmod q,
\]
the literal carry varies through the exact lift jump
\[
2^i-2^j.
\]

So the model is not cheating by omitting the CP71 lift sequence. It realizes
the strongest possible lift-dispersed branch.

Likewise, because the lower row is a common translate by \(h\), the exact
translation is identical on both p-rows.

---

## 7. What the model deliberately does not supply

The assigned labels (10)--(11), (15) are **formal** one-port labels.

This checkpoint does **not** claim there exist cubic root records whose
actual physical
\[
(\zeta,\nu)
\]
values equal those labels.

It also does not claim the formal exact scores \(S_j,S_j-h\) have cubic
two-sum representations with globally root-private physical roots.

Those are precisely the two genuinely arithmetic requirements absent from
the abstract model.

The latest uniform pair-score theorem says that *if* such a physical record
exists at a fixed exact score, its multiplicity is only \(M^{o(1)}\). It does
not guarantee existence for the exponentially separated sequence (4).

Therefore the model isolates the missing theorem exactly:

\[
\boxed{
\text{cubic physical realizability}
+
\text{actual one-port formula}
\Longrightarrow
\text{expansion or exact carrier}.
}
\tag{18}
\]

---

## 8. Consequence for proof routing

The following mechanisms are now formally exhausted as standalone inputs:

- another BSG/Freiman theorem on the label group;
- another exact-score energy dichotomy;
- another lift-jump dispersion dichotomy;
- matching/rainbow extraction;
- common literal \(h\);
- fixed p-row residues;
- distinct q-columns;
- the one-sequence CRT lift identity.

All of them hold simultaneously in the model.

Thus a successful next theorem must use an identity specific to the cubic
physical map, for example:

1. an algebraic relation between the exact score/lift and the genuine
   voltage coordinate \(\zeta\);

2. an algebraic relation coupling the genuine quotient phase \(\nu\) to the
   same exact score/lift;

3. a two-port identity showing the same formal Latin action cannot occur
   simultaneously on the companion physical maps;

4. extraction of a bounded-degree characteristic-zero carrier from a
   polynomial subset on which the real cubic labels behave like the formal
   translations above.

This is now the narrowest non-artificial P0.

No global STATUS.md / HANDOFF.md edit is made.
