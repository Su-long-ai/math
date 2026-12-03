# C02 checkpoint — zero curl leaves the common horizontal CRT carry profile formally arbitrary

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED algebraic no-go / scope correction. Scalar eighth remains OPEN.

The weighted popular-shift theorem reduces every no-saving synchronized strip to a regular dense q-column core.  A tempting next step is to claim that the zero-integer-curl identities themselves force the exact CRT lifts on that core to vary slowly, lie in an arithmetic progression, or have small additive complexity.

They do not.

Fix the two genuine p-rows \(i,i'\) and choose the additive CRT lifts used by the frozen physical matrix:
\[
s_{ij}
=
a_i+b_j+pqL_{ij},
\qquad
s_{i'j}
=
a_{i'}+b_j+pqL_{i'j}.
\tag{1}
\]

On one exact vertical level \(h\),
\[
s_{ij}-s_{i'j}=h
\]
for every strip column \(j\).  Therefore
\[
\boxed{
L_{ij}-L_{i'j}
=
c_h
:=
\frac{h-(a_i-a_{i'})}{pq},
}
\tag{2}
\]
a constant independent of \(j\).

Equation (2) is the **entire** carry consequence of same-level zero curl at this stage.

Indeed, for an arbitrary integer function
\[
\lambda:J\to\mathbf Z
\]
one may set formally
\[
L_{ij}=\lambda_j,
\qquad
L_{i'j}=\lambda_j-c_h.
\tag{3}
\]
Then every vertical level is exactly \(h\), and for every pair of columns
\[
L_{ij}-L_{ik}-L_{i'j}+L_{i'k}=0.
\tag{4}
\]

Thus the complete zero-curl clique is compatible with an **arbitrary common horizontal carry profile** \(\lambda_j\).

The corresponding exact horizontal score difference is
\[
\boxed{
t_{jk}
=
s_{ij}-s_{ik}
=
(b_j-b_k)
+
pq(\lambda_j-\lambda_k),
}
\tag{5}
\]
and the lower row has the identical \(t_{jk}\).

Hence even after the q-column set \(J\) is known to have subpower doubling, the exact horizontal differences can be made as additively wild as the discrete derivatives of an arbitrary \(\lambda\).

This proves that no further exact-score AP/carry rigidity can be extracted from:

- CRT congruences;
- fixed p-row pair;
- fixed exact vertical level \(h\);
- zero integer curl;
- or the native q-column additive structure alone.

Any successful carry theorem must use the fact that every formal score in (1) is actually represented by a **physical cubic pair from the common root set**, with the companion/root-private constraints.  That physical realizability is genuinely new information; it is not encoded in the linear CRT carry equations.

---

## 1. Exact CRT identity on a synchronized strip

The frozen matrix theorem chooses additive CRT lifts
\[
a_i\equiv i\pmod p,\quad a_i\equiv0\pmod q,
\]
\[
b_j\equiv0\pmod p,\quad b_j\equiv j\pmod q.
\]

Every occupied physical score cell has
\[
s_{ij}=a_i+b_j+pqL_{ij}
\]
for an integer \(L_{ij}\).

Fix two rows \(i,i'\).  Then
\[
h_j=s_{ij}-s_{i'j}
=
(a_i-a_{i'})
+
pq(L_{ij}-L_{i'j}).
\tag{6}
\]

A synchronized strip is exactly a set of columns on which
\[
h_j=h.
\]
Therefore (2) follows.

Conversely, (2) implies
\[
h_j=h
\]
for every selected column.

So there is no hidden extra equation in the strip definition.

---

## 2. Zero curl cancels the common profile identically

For columns \(j,k\), the integer lift curl is
\[
\mathcal C_{jk}
=
L_{ij}-L_{ik}-L_{i'j}+L_{i'k}.
\]

Substitute
\[
L_{i'j}=L_{ij}-c_h,
\qquad
L_{i'k}=L_{ik}-c_h.
\]
Then
\[
\mathcal C_{jk}
=
L_{ij}-L_{ik}
-
(L_{ij}-c_h)
+
(L_{ik}-c_h)
=
0.
\tag{7}
\]

Thus once the two row profiles differ by a constant, **every** pair of columns is automatically a zero-curl rectangle.

This is why the heavy strip is a clique.

It also shows that the clique supplies no second-difference control on the common profile \(j\mapsto L_{ij}\).

---

## 3. Popular native shifts do not constrain the exact carry derivative

Let
\[
J=\{C(R_j)\}
\subset\mathbf F_q
\]
be the q-column set.

For a popular shift
\[
\tau
\]
the center matching consists of
\[
(j,k)
\quad\text{with}\quad
k-j=\tau
\]
in the native q-coordinate.

Equation (5) gives
\[
t_{jk}
=
(b_j-b_k)
+
pq(\lambda_j-\lambda_k).
\tag{8}
\]

The first term is fixed modulo \(pq\) by the native shift, up to the harmless choice of additive representatives.  All remaining exact-lift freedom is
\[
pq(\lambda_j-\lambda_k).
\]

Therefore even if
\[
|J\cap(J-\tau)|=K^{1-o(1)}
\]
for \(K^{1-o(1)}\) shifts, the exact horizontal shifts \(t_{jk}\) may still have arbitrary derivative profiles at the formal CRT level.

No Freiman statement about \(J\) alone controls those derivatives.

---

## 4. The first-prime native state cannot recover this lost information

One might hope to use the original p-native Fourier state on the horizontal records.

Main's
\[
\texttt{c01-dual-prime-native-product-transpose-gauge.md}
\]
already rules this out in the q-transposed proof order:

- the p-native additive phase is a global scalar on the fixed p-row pair;
- the p-native multiplicative product character factors into source/target vertex units.

So the entire existing p-native multiplier is a gauge after q-transposition.

Likewise the q-native additive center shift is a diagonal gauge for operator norms.

Thus neither of the two existing native spectral systems sees the \(pq\)-carry derivative in (8).

---

## 5. This is an algebraic no-go, not a physical counterexample

The formal construction (3) assigns integer score lifts.  It does **not** claim that for an arbitrary function \(\lambda\) every assigned score cell is represented by an actual cubic pair from the given root set.

That distinction is exactly the point.

The remaining theorem must exploit physical realization.

For every strip column \(j\), the formal scores
\[
s_{ij},
\qquad
s_{i'j}=s_{ij}-h
\]
are actually carried by two root-disjoint physical binary pairs, and the entire chosen strip is globally root-private.

So a successful successor may use:

1. simultaneous physical representability of \(s\) and \(s-h\);
2. the fixed p-row and q-column score conditions;
3. global root privacy across \(K\) records;
4. cross-prime recurrence of any extracted characteristic-zero carrier.

But it may not infer carry regularity from (4) alone.

---

## 6. Updated physical-only successor

Combine this no-go with
\[
\texttt{c02-word-matching-weighted-popular-shift-stability.md}.
\]

In the no-saving branch one may assume a regular dense center graph:
\[
|J_{\rm reg}|=K^{1-o(1)},
\]
each center has
\[
K^{1-o(1)}
\]
popular-shift partners, and every such center edge has
\[
|L_e|=|R_e|=K^{1-o(1)}.
\]

The exact remaining problem is now:

> classify physical cubic realizations of a dense low-doubling q-score core when the common horizontal CRT carry function is otherwise arbitrary.

A valid theorem must prove one of:

- physical realizability forces \(\lambda\) onto a low-complexity exact carrier on a \(K^{1-o(1)}\) subcore;
- a wild \(\lambda\) forces a power loss in the genuine two-port word distributions;
- or a rich realization lifts to a bounded-degree characteristic-zero carrier paid by the existing cross-prime theorem.

No zero-curl/AP shortcut remains.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
