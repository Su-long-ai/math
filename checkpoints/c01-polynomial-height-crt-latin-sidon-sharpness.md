# C01 sharpness repair — the formal CRT Latin–Sidon model can be made polynomial-height

**Status: PROVED repair of the formal sharpness model. Scalar eighth remains OPEN.**

The formal CRT Latin--Sidon checkpoint used the lift sequence
\[
\ell_j=2^j.
\]
That choice makes exact score differences visibly Sidon, but it leaves a
possible escape route:

> perhaps the model is irrelevant because physical cubic pair scores have
> only polynomial height, whereas \(2^j\) is exponentially large when the
> strip size \(K\) is polynomial.

This escape route is false.

There is an explicit **polynomial-height** replacement with all the same
formal properties.

Let
\[
q=K
\]
be prime and index
\[
0\le j<K.
\]
Put
\[
B=4K^2,
\qquad
\boxed{
\ell_j=Bj+j^2.
}
\tag{1}
\]
Define
\[
t_j=j+q\ell_j
=
(1+qB)j+qj^2.
\tag{2}
\]
Then

1. \(t_j\equiv j\pmod q\), so the q-columns are all distinct;
2. every nonzero ordered integer difference
   \[
   t_j-t_i
   \]
   is unique;
3. \(\ell_j=O(K^3)\);
4. \(t_j=O(K^4)\).

Consequently the synchronized exact scores
\[
\boxed{
S_j=a+p\,t_j
}
\tag{3}
\]
have
\[
S_j\equiv a\pmod p,
\qquad
S_j\equiv a+pj\pmod q,
\]
and every nonzero exact difference \(S_j-S_i\) is unique.

At the natural critical scale
\[
p,q,K\le n^{1+o(1)},
\qquad
M=n^{2+o(1)},
\]
the score height is only
\[
\boxed{
|S_j|\le n^{5+o(1)}=M^{5/2+o(1)},
}
\tag{4}
\]
strictly inside the available cubic pair-score height
\[
O(M^3)=n^{6+o(1)}.
\]

Thus polynomial physical height, the CRT lift bound, and q-column
distinctness are simultaneously compatible with the abstract
Latin--Sidon / subgroup-label extremizer.

The only genuinely missing condition remains:

\[
\boxed{
S_j,S_j-h
\text{ must be realized by actual cubic root pairs and the formal group
labels must equal the true }(\zeta,\nu)\text{ values.}
}
\]

So no future route should try to close the terminal branch merely by
observing that the old \(2^j\) model had exponential height.

---

## 1. Exact Sidon difference proof

Write
\[
A=1+qB.
\]
Then
\[
t_j=Aj+qj^2.
\]

For
\[
0\le i<j<K,
\]
put
\[
d=j-i,
\qquad
s=i+j.
\]
Then
\[
\boxed{
t_j-t_i
=
d(A+qs).
}
\tag{5}
\]

Suppose
\[
d(A+qs)=d'(A+qs')
\tag{6}
\]
for two positive ordered differences, where
\[
1\le d,d'\le K-1,
\qquad
0\le s,s'\le 2K-2.
\]

Rearrange:
\[
A(d-d')
=
q(d's'-ds).
\tag{7}
\]

If
\[
d\ne d',
\]
then
\[
|A(d-d')|\ge A=1+4qK^2.
\tag{8}
\]

But
\[
|d's'-ds|
\le
d's'+ds
<
4K^2,
\]
so
\[
|q(d's'-ds)|
<
4qK^2,
\tag{9}
\]
contradicting (8).

Hence
\[
d=d'.
\]
Equation (6) then gives
\[
s=s'.
\]

The system
\[
j-i=d,
\qquad
i+j=s
\]
determines \(i,j\) uniquely. Therefore every positive difference is unique.

Negative differences are their negatives, so every nonzero ordered
difference has multiplicity one:
\[
\boxed{
r_T\le1
\qquad(T\ne0).
}
\tag{10}
\]

Thus
\[
E_{\mathbf Z}(\{t_j\})
=
2K^2-K,
\tag{11}
\]
exactly as in the exponential model.

Multiplication by the fixed nonzero integer \(p\) preserves difference
multiplicity, so (11) also holds for \(\{S_j\}\).

---

## 2. CRT strip identities

Choose a nonzero exact level
\[
h=qH
\]
with
\[
h\equiv c-d\pmod p
\]
for the desired fixed top/bottom p-row residues.

Set
\[
S'_j=S_j-h.
\]

Then

\[
S_j\equiv c\pmod p,
\qquad
S'_j\equiv d\pmod p,
\]
after choosing \(a\equiv c\pmod p\),

\[
S_j-S'_j=h
\]
literally for every \(j\), and because \(q\mid h\),

\[
S_j\equiv S'_j\pmod q.
\]

Moreover
\[
S_j\equiv a+pj\pmod q,
\]
so the q-columns are pairwise distinct.

Thus the exact synchronized CRT normal form is preserved with one common
polynomial-height lift sequence.

---

## 3. Height audit

From (1),
\[
0\le\ell_j
\le
4K^2(K-1)+(K-1)^2
=
O(K^3).
\tag{12}
\]

Hence
\[
t_j
=
j+q\ell_j
=
O(qK^3).
\tag{13}
\]

For
\[
q\asymp K,
\]
\[
t_j=O(K^4).
\]

Therefore
\[
S_j=a+pt_j
=
O(pK^4).
\tag{14}
\]

At the worst terminal scale
\[
p,K\le n^{1+o(1)},
\]
this is
\[
O(n^{5+o(1)}).
\]

Physical roots have
\[
|x|\le M=n^{2+o(1)},
\]
so a cubic pair score has natural height
\[
O(M^3)=O(n^{6+o(1)}).
\]

Hence the repaired formal score set fits comfortably inside the genuine
archimedean score window.

The same is true of the exact lift values
\[
\ell_j=O(n^{3+o(1)}),
\]
which are themselves polynomial height.

---

## 4. Reattach the subgroup-label sharpness model

As before, use
\[
H=\mathbf F_q\times\{1\}
\subset
G_q
\]
and assign
\[
\ell_0(j)=\ell_f(j)=(j,1),
\]
\[
\rho_0(j)=\rho_f(j)=(-j,1).
\]

For every
\[
a=(t,1)\in H,
\]
the left and right translated-label relations are perfect \(K\)-edge
matchings.

Because the exact score set is Sidon in differences, every nonidentity
matching is rainbow in literal exact translation.

Thus the repaired model simultaneously has

- common literal nonzero \(h\);
- fixed top/bottom p-rows;
- distinct q-columns;
- one common polynomial-height CRT lift sequence;
- minimal exact-score additive energy;
- an exact low-doubling label subgroup;
- \(K\) critical group shifts;
- \(K\)-edge translated matchings at every shift;
- rainbow literal carries on every nonzero shift;
- the same construction on the companion port.

No exponential quantity remains.

---

## 5. Consequence

The terminal sharpness model is not an artefact of allowing enormous
integer lifts.

Therefore the following prospective shortcuts are invalid:

- “the lift sequence must have polynomial height, so broad-a/rainbow-U is
  impossible”;
- “a Sidon exact-score set of size \(K\) needs exponentially large
  integers”;
- “the CRT columns cannot remain distinct once the lift sequence is kept
  inside the cubic score window”.

All three are refuted by (1)--(14).

The next input must genuinely use the arithmetic image of the cubic roots:

1. existence of integer root pairs at all selected exact scores;
2. simultaneous realization of the common exact level \(h\);
3. the true rational one-port map
   \[
   \text{outer record}\mapsto(\zeta,\nu).
   \]

No global STATUS.md / HANDOFF.md edit is made.
