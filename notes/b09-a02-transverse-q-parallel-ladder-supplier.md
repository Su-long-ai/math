# Parallel A2/B09 ladders admit an independent transverse root-scale q-mark at subpower cost

**Branch:** research/b09-a02-transverse-q-parallel-ladders-20261204  
**Status:** PROVED a genuine second arithmetic mark on the existing same-carrier p-root-injective parallel-ladder source. This does **not** create a second B09 character and does **not** exactify the p-holonomy relation. It supplies the true integer divisor
\[
q\mid\Delta
\]
of the vertical parallel-chain score displacement while keeping the original p-ladder, roots, full labels and row provenance.

This note clarifies the relation between

- the native two-prime rectangle supplier, and
- the parallel full-label chain construction.

The algebraic role map is exact, but the original supplier cannot simply be applied after the A2 ladder has already been selected.  A direct q-bank Cauchy argument on the canonical chain scores repairs the quantifier order.

---

## 1. Exact role map

Fix a bounded cubic increment word
\[
\mathbf D=(D_0,\ldots,D_{m-1}),
\qquad D_j\ne0,
\]
and canonical parallel chains
\[
\mathcal C,\mathcal C'
\]
from one full-label block.

Write their witness chord scores as
\[
d_j=d_0+p_j,
\qquad
d'_j=d'_0+p_j,
\qquad
p_{j+1}-p_j=D_j.
\]

Their vertical displacement is
\[
\boxed{
\Delta=d'_j-d_j=d'_0-d_0,
}
\tag{1}
\]
independent of \(j\).

For one ladder cell between positions \(j,j+1\), the four actual chord scores are
\[
d_j,\quad d_j+D_j,\quad d_j+\Delta,\quad d_j+D_j+\Delta.
\tag{2}
\]

Compare with the true two-prime rectangle notation
\[
t=z_0-z_1=w_0-w_1,
\qquad
h=z_0-w_0=z_1-w_1.
\]
Taking
\[
z_0=d_j,\quad
z_1=d_j+D_j,\quad
w_0=d_j+\Delta,\quad
w_1=d_j+D_j+\Delta
\]
gives exactly
\[
\boxed{
t=-D_j,\qquad h=-\Delta.
}
\tag{3}
\]

So the supplier's transverse integer increment \(h\) is genuinely the parallel-chain vertical displacement \(\Delta\), up to orientation.

This is not a notation analogy.

---

## 2. Why the old two-prime supplier cannot simply be inserted after A2 extraction

The native two-prime theorem starts from the global positive eight-root source and first selects marks
\[
p\mid t,\qquad q\mid h.
\]

The bank-first A2 route uses a different proof order:

1. freeze a native first-prime mark from the original hard scalar source;
2. pass to a root-injective marked hard dyad;
3. extract private necklaces;
4. choose a broad full-label word;
5. pair canonical parallel chains.

Nothing in those steps says that the already-frozen B09 prime divides every later horizontal increment \(D_j\).

Therefore the statement
\[
\text{“the global two-prime supplier gives }p\mid D_j,\ q\mid\Delta
\text{ on the selected ladder”}
\]
is not justified.

The role map (3) is exact; the quantifier order is not.

---

## 3. Direct q-bank attachment on the already-selected parallel chains

Let
\[
\mathscr C=\{\mathcal C_1,\ldots,\mathcal C_K\}
\]
be the canonical selected chains in one fixed full-label increment block.

The existing bundle theorem proves that one fixed initial integer score supports only
\[
M^{o(1)}
\]
selected chains. Hence
\[
\boxed{
\#\{(i,j):d_0(\mathcal C_i)=d_0(\mathcal C_j)\}
\le
K\,M^{o(1)}.
}
\tag{4}
\]

Assume, as on an excess top word,
\[
\boxed{
K\ge n^{1+\eta}
}
\tag{5}
\]
for one fixed \(\eta>0\).

Choose a prespecified positive-density bank \(\mathcal Q\) of root-scale primes
\[
q\asymp n
\]
disjoint from the native p-bank.

We may also delete every \(q\) dividing the fixed nonzero integer
\[
\prod_{j=0}^{m-1}D_j.
\tag{6}
\]
Since \(m=O(1)\) and all \(D_j\) have polynomial height, only \(O_{P,m}(1)\) root-scale primes are removed.

Thus, for every remaining \(q\in\mathcal Q\),
\[
\boxed{
q\nmid D_j
\qquad(0\le j<m).
}
\tag{7}
\]

---

## 4. Cauchy on initial score residues

For fixed \(q\), partition the \(K\) chains by
\[
d_0(\mathcal C)\bmod q.
\]

If the residue class sizes are \(m_r(q)\), then
\[
\sum_r m_r(q)=K.
\]
Cauchy gives
\[
\boxed{
\sum_r m_r(q)^2
\ge
\frac{K^2}{q}.
}
\tag{8}
\]

The left side counts ordered chain pairs with
\[
q\mid d'_0-d_0=\Delta.
\]

Subtract the exact-equal pairs (4). For every \(q\),
\[
\#\{(\mathcal C,\mathcal C'):
\Delta\ne0,\ q\mid\Delta\}
\ge
\frac{K^2}{q}
-
K M^{o(1)}.
\tag{9}
\]

Since
\[
K\ge n^{1+\eta}
\]
and
\[
q\asymp n,
\]
the first term dominates:
\[
K^2/q
=
K\,n^{\eta+o(1)}
\gg
K M^{o(1)}.
\]

Therefore, uniformly over the retained q-bank,
\[
\boxed{
\#\{(\mathcal C,\mathcal C'):
\Delta\ne0,\ q\mid\Delta\}
\ge
K^2 q^{-1}M^{-o(1)}.
}
\tag{10}
\]

---

## 5. Sum the q-bank

For a positive-density prime bank in a fixed root-scale interval,
\[
\sum_{q\in\mathcal Q}\frac1q
=
n^{-o(1)}.
\tag{11}
\]

Summing (10),
\[
\boxed{
\sum_{q\in\mathcal Q}
\#\{(\mathcal C,\mathcal C'):
\Delta\ne0,\ q\mid\Delta\}
\ge
K^2 M^{-o(1)}.
}
\tag{12}
\]

A fixed nonzero integer displacement
\[
|\Delta|\le M^{O_P(1)}
\]
has only
\[
O_P(1)
\]
prime divisors in the root-scale interval \(q\asymp n\).

Hence the marked multiplicity in (12) is bounded.

Dividing by that attachment multiplicity gives
\[
\boxed{
K^{2-o(1)}
}
\tag{13}
\]
distinct ordered parallel-chain pairs which admit at least one true root-scale mark
\[
\boxed{
q\mid\Delta,\qquad
q\nmid D_j\ \text{for every }j.
}
\tag{14}
\]

This is the direct transverse-q supplier on the actual A2 parallel chains.

---

## 6. Every marked chain pair gives a true CRT score rectangle at every ladder position

For a marked pair and every \(j\),
\[
d'_j-d_j=\Delta\equiv0\pmod q,
\]
while
\[
d_{j+1}-d_j=D_j\not\equiv0\pmod q.
\]

Therefore the four actual integer chord scores in (2) satisfy
\[
\boxed{
d'_j\equiv d_j\pmod q,
\qquad
d'_{j+1}\equiv d_{j+1}\pmod q,
}
\tag{15}
\]
with
\[
\boxed{
d_{j+1}\not\equiv d_j\pmod q.
}
\tag{16}
\]

Thus the entire parallel bundle is vertically score-aligned modulo \(q\), while every horizontal ladder step remains nonzero modulo \(q\).

This is exactly the switched score geometry of the transverse-prime supplier.

No B09 phase has been introduced at q.

---

## 7. Compatibility with the existing p-root-injective carrier

The q-marking procedure only refines pairs of already-selected canonical chains.

It does not change:

- the native p-mark;
- p-root injectivity;
- endpoint privacy;
- full-support holes;
- exact full labels;
- original row provenance;
- the literal B09 phase at p.

Hence the same physical ladder simultaneously carries

1. the original root-injective B09 prime \(p\);
2. the exact vertical divisor
   \[
   q\mid\Delta;
   \]
3. horizontal nondivisibility
   \[
   q\nmid D_j.
   \]

The q coordinate can remain an auxiliary provenance label.

---

## 8. What the q-mark does **not** prove

The new mark does not imply
\[
H_{\rm B09}(e,f)\equiv1\pmod q.
\]

It does not provide a second Mellin character.

It does not imply that the modular rank-one p-correspondence is also a rank-one q-correspondence.

It does not exactify a p-polynomial relation merely because \(pq\asymp n^2\).

The only new fact is the genuine characteristic-zero divisibility
\[
q\mid\Delta
\]
together with the full vertical score alignment (15).

Any future use must exploit that exact score geometry, not pretend that the B09 holonomy was duplicated at q.

---

## 9. Superlinear rich p-correspondences inherit a transverse q-substructure

The same argument applies to **any** subfamily
\[
\mathscr S\subseteq\mathscr C
\]
of canonical chains with
\[
|\mathscr S|\ge n^{1+\eta}.
\]

Therefore, if a harmful rich modular B09 correspondence contains a superlinear physical common-neighbour family of this size, then it contains
\[
|\mathscr S|^{2-o(1)}
\]
ordered candidate pairs with an independent root-scale q-mark satisfying
\[
q\mid\Delta,
\qquad
q\nmid D_j.
\tag{17}
\]

So a genuinely superlinear rank-one p-correspondence is automatically accompanied by a dense family of true q-vertical score coincidences.

This is the strongest lawful two-prime structure currently available on the B09 exceptional branch.

---

## 10. Exact successor

The remaining arithmetic question is now concrete:

> On the p-root-injective modular rank-one correspondence
> \[
> U(a)V(b)=c\pmod p,
> \]
> bound or classify a superlinear family of actual transitions which also contains a dense pair set with
> \[
> q\mid\Delta
> \]
> for independent root-scale \(q\)'s and with all horizontal \(D_j\) nonzero modulo q.

Possible exits are:

1. a q-score incidence bound inside the p-rank-one surface;
2. a low-height difference polynomial whose values are divisible by both the p-rank-one numerator and the q-vertical selector;
3. a characteristic-zero carrier forced by repeated q-vertical score alignment.

None is claimed here.

**Main scalar theorem remains OPEN.**
