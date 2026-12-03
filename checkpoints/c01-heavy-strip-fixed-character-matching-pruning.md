# C01 checkpoint — fixed native score shift is a matching, so every fixed character is negligible on sub-square-root strips

**Status: PROVED stronger bad-character pruning using the CRT column geometry. Scalar eighth remains OPEN.**

The preceding character-pruning checkpoint used only
\[
\sum_{\tau,H}N_{\tau,H}^2\le T^2
\]
and therefore showed that one fixed bad character costs at most
\(T^2/q\).

The synchronized CRT book has a stronger exact property.

Its leaves come from distinct q-columns, and the q-native score of one leaf
is exactly its column residue
\[
C_j\in\mathbf F_q.
\]
Therefore, for every fixed native score shift
\[
\tau=C_k-C_j,
\]
each source leaf \(j\) has **at most one** target leaf \(k\), and conversely.

So the \(\tau\)-edges form a partial matching.

This gives
\[
N_{\tau,H}\le K
\]
on a \(K\)-leaf book and hence, for every prescribed multiplicative
character,
\[
\boxed{
\mathcal V_\chi
\le
\frac{K}{q-1}\,T.
}
\]

In the entire sub-square-root regime
\[
K\le q^{1/2+o(1)},
\]
one fixed character contributes at most
\[
q^{-1/2+o(1)}T.
\]

Thus the quadratic character is not merely negligible deep below the
threshold: it is negligible throughout the whole branch where the genuine
nonprincipal Parseval lower is used.

The same applies to any \(q^{o(1)}\)-sized menu of exceptional characters.

---

## 1. Distinct q-native score coordinates

Let
\[
\mathcal B=\{R_1,\ldots,R_K\}
\]
be one canonical root-private synchronized strip extracted from the CRT
matrix.

The leaves occupy distinct q-columns.  Write the q-column score residue of
\(R_j\) as
\[
C_j\in\mathbf F_q.
\]

Because the original selected CRT matrix has one physical representative per
cell, the columns in one strip are distinct:
\[
\boxed{
j\ne k\Longrightarrow C_j\ne C_k.
}
\tag{1}
\]

The two binary shores of \(R_j\) have exact score difference
\[
h\equiv0\pmod q,
\]
so both have the same q-native residue score \(C_j\).

Thus the native score shift of an ordered leaf pair is literally
\[
\boxed{
\tau_{jk}=C_k-C_j.
}
\tag{2}
\]

---

## 2. Every fixed-\(\tau\) graph is a partial matching

Fix
\[
\tau\in\mathbf F_q.
\]

For a source leaf \(j\), a target \(k\) satisfying
\[
\tau_{jk}=\tau
\]
must have
\[
C_k=C_j+\tau.
\]

By injectivity (1), there is at most one such \(k\).

Similarly, fixing the target \(k\) determines at most one source
\[
C_j=C_k-\tau.
\]

Hence
\[
\boxed{
E_\tau
=
\{(j,k):\tau_{jk}=\tau\}
\text{ is a partial matching.}
}
\tag{3}
\]

In particular
\[
\boxed{
|E_\tau|\le K.
}
\tag{4}
\]

No algebraic estimate is used here; this is exact CRT column ownership.

---

## 3. Add the relative-\(H\) coordinate

Let
\[
N_{\tau,H,c}
\]
count the live ordered pair atoms in the genuine joint cell
\[
(\tau,H,c),
\]
and put
\[
N_{\tau,H}
=
\sum_{c\ne0}N_{\tau,H,c}.
\]

Since the \(H\)-partition only refines the fixed-\(\tau\) matching,
\[
\boxed{
N_{\tau,H}\le |E_\tau|\le K.
}
\tag{5}
\]

Let
\[
T=\sum_{\tau,H}N_{\tau,H}
\]
be the live pair count.

Then
\[
\boxed{
\sum_{\tau,H}N_{\tau,H}^2
\le
K\sum_{\tau,H}N_{\tau,H}
=
KT.
}
\tag{6}
\]

This is one full factor \(K\) stronger than the universal \(T^2\) bound on
a complete \(K\)-book, where \(T\asymp K^2\).

---

## 4. One prescribed character

For a fixed multiplicative character \(\chi\), the normalized joint
contribution is
\[
\mathcal V_\chi
=
\frac1{q^2(q-1)}
\sum_{\gamma,\xi}
|S_{\gamma,\xi,\chi}|^2.
\]

Additive Parseval gives
\[
\mathcal V_\chi
=
\frac1{q-1}
\sum_{\tau,H}
\left|
\sum_c\chi(c)N_{\tau,H,c}
\right|^2.
\]

Using
\[
\left|\sum_c\chi(c)N_{\tau,H,c}\right|
\le N_{\tau,H}
\]
and (6),
\[
\boxed{
\mathcal V_\chi
\le
\frac{KT}{q-1}.
}
\tag{7}
\]

This is valid for every character, including the quadratic one.

---

## 5. A menu of exceptional characters

For any set
\[
\mathcal X_{\rm bad}
\]
of \(B\) characters,
\[
\boxed{
\sum_{\chi\in\mathcal X_{\rm bad}}
\mathcal V_\chi
\le
\frac{BKT}{q-1}.
}
\tag{8}
\]

Hence if
\[
BK\le q^{1-\eta},
\]
the entire bad menu contributes only
\[
q^{-\eta+o(1)}T.
\]

In particular every \(q^{o(1)}\)-sized algebraic exception menu is
power-negligible on
\[
K\le q^{1-\eta}.
\]

---

## 6. Entire sub-square-root branch

The genuine nonprincipal heavy-strip Parseval lower is used when
\[
T\lesssim q.
\]

For a complete root-private \(K\)-book,
\[
T\asymp K^2,
\]
so this is the range
\[
K\lesssim q^{1/2}.
\]

Equation (7) gives, uniformly throughout this whole range,
\[
\boxed{
\mathcal V_\chi
\le
q^{-1/2+o(1)}T
}
\tag{9}
\]
for every single prescribed character.

Thus no one character can carry a constant fraction of the signed lower.

In particular the unique quadratic rank-one exception from the rooted
native hyperbola theorem is harmless on **all** sub-square-root books, not
only on a deep interior subrange.

---

## 7. Consequence for localization

The full nonprincipal variance satisfies
\[
\mathcal V_{\rm np}\gg T
\]
away from the near-threshold endpoint of the existing Parseval inequality.

Since every individual character contributes only
\[
O(KT/q),
\]
the \(T\)-scale mass must be distributed across at least
\[
\boxed{
\gg \frac qK
}
\tag{10}
\]
nonprincipal characters, up to constants/subpower factors.

For
\[
K\le q^{1/2},
\]
this is at least
\[
q^{1/2-o(1)}
\]
different genuine characters.

This is stronger than merely finding one nonquadratic character.

It says the sub-square-root scalar source creates **broad native-character
support**.

---

## 8. Strategic consequence

The strictness problem should no longer localize to one character too
early.

On the synchronized CRT book, the true signed lower is spread over
\[
\gtrsim q/K
\]
nonprincipal characters.

Any whole-book upper that can sum those character channels with even a
small amount of orthogonality may gain over the critical single-character
Schur envelope.

Conversely a countermodel saturating the critical line must realize broad
coherence simultaneously across many nonprincipal characters, not just
exploit the quadratic rank-one lane.

This is the next discriminating structural target.

No global STATUS.md or HANDOFF.md edit is made.
