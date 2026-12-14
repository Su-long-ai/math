# The two-root jet test on one stock of true residue rows

**PROVED conditional structure.** A critical-height near-sixth model
has a dichotomy. Either its joint raw/square/cubic support has a
fixed power of slack above the sixth scale (and so it has power-many
actual cubic readings with both lower moments fixed), or almost all
of its roots, classified at \(q\asymp n^{4/5}\), sit in rows with a
near-maximal raw interval and *simultaneously* minimal three-reading
growth. After a subpower thinning in each large row, **every**
short additive relation on the rescaled roots then preserves squares
and cubes exactly. This is a necessary condition, not a contradiction.
The scalar eighth-moment bound is **OPEN**.

## 1. Quantitative form on the original model

Let \(f(x)=a x^3+b x^2+c x+e\) be fixed integral with \(a\ne0\).
Use the [critical low-fold model](../checkpoints/original-critical-all-grids-and-raw-square-lifting.md):
\[
 X\subset [-M,M]\cap\mathbb Z,\quad |X|=n,\quad M=n^{2+o(1)},
 \quad S=f(X),\qquad |tS|\le n^{2+o(1)}\quad(t\ge1\ {\rm fixed}).
\]
Set \(G=\{(x,x^2,f(x)):x\in X\}\). Assume for a fixed \(0\le\lambda\le2\)
that for every fixed \(t\)
\[
                         |tG-tG|\le n^{6+\lambda+o(1)} .              \tag{1}
\]
The choice \(\lambda=2\) is automatic. The choice \(\lambda=0\)
holds if the number of true cubic readings at exact raw and square
zero on every fixed signed fold is subpower: there are only
\(O_t(M^3)\) pairs of lower readings and one can subtract a base
in each fibre. Conversely a fixed-power violation of (1) at
\(\lambda=0\) supplies power-many distinct actual cubic values
on a single such fibre. This converse uses a possibly larger word
length for the signed zero-fibre conclusion.

Let \(2/3\le\beta<1,\ Q=n^{\beta+o(1)}\). For almost every
prime \(q\in[Q,2Q]\) write
\[
 Y_r=\{(x-r)/q:x\in X,\ x\equiv r\bmod q\},\qquad 0\le r<q.
\]
For words of equal length \(t\) in one \(Y_r\), let
\(D_r(t)=\{(\Delta y,\Delta y^2,\Delta y^3)\}\), where
\(\Delta y^j\) denotes a **difference of sums of powers**.
For all but \(o(n)\) of the original roots, their rows satisfy
\[
 \begin{array}{rl}
 |Y_r| &= n^{1-\beta+o(1)},\\
 |D_r(t)\cap\{\,\Delta y=0\,\}|
        &\le n^{(4+\lambda-5\beta)_++o(1)},\\
 |D_r(t)\cap\{\,q\mid\Delta y\,\}|
        &\le n^{(6+\lambda-7\beta)_++o(1)},\\
 |D_r(t)| &\le n^{\max(\beta,6+\lambda-6\beta)+o(1)} .             \tag{2}
 \end{array}
\]
The same bounds hold outside \(o(q)\) exceptional rows, with
the first line then replaced by its upper bound. We use
\(z_+=\max(0,z)\). The conclusions hold for all fixed \(t\),
or up to a sufficiently slowly growing common order. No positive
density is asserted among rows of size \(\asymp n/q\) with fixed
comparison constants.

## 2. One true two-dimensional kernel; no general vector prime-power hypothesis

Write
\[
 H_t=\{(\Delta x^2,\Delta f):\Delta x=0
              \text{ on two }t\text{-words of }X\},\qquad
 B_t=\{u:(u,0)\in H_t\}.
\]
For every fixed \(t\), \(|B_t|\le n^{2+\lambda+o(1)}\).
Indeed fix any small \(\xi>0\). By
[the summed prime tables](../checkpoints/original-summed-prime-translations.md)
there is a fixed \(s\) such that \(sG-sG\) has at least
\(n^{4-\xi}\) different (raw,score) pairs. Add one representative
of each pair to every \((0,u,0)\) for \(u\in B_t\).
These sums are distinct in \((s+t)G-(s+t)G\); apply (1)
and then let \(\xi\) decrease.

For almost every indicated \(q\), simultaneously for \(h=2,3\),
\[
          |H_t\cap(q^h\mathbb Z)^2|
       \le n^{(2-h\beta)_++(2+\lambda-h\beta)_++o(1)} .              \tag{3}
\]
For the score coordinate, the
[one-dimensional physical prime-power theorem](../checkpoints/original-typical-prime-powers-by-physical-extrapolation.md)
on \(2S\) gives at most \(n^{(2-h\beta)_++o(1)}\) values in
\((tS-tS)\cap q^h\mathbb Z\): use the representatives argument
in that theorem, also when the projection is not injective.
Here \(|2S|\ge n^{2-o(1)}\) by the
[cubic fourth moment](../checkpoints/original-cubic-image-fourth-and-global-eighth-saving.md)
and Cauchy, so it has low doubling. Subtract a base in each
such score fibre; the remaining differences in the square coordinate
belong to \(B_{2t}\cap q^h\mathbb Z\).
For this last count apply the **same scalar theorem** to a slowly
saturated \(B_u\), of size at most \(n^{2+\lambda+o(1)}\).
Explicitly \(0\in B_j\subset B_{j+1}\), \(B_j+B_j\subset B_{2j}\).
Choose \(J\to\infty\) so slowly that the size bound holds through
\(2J\) and all heights are polynomial. A dyadic \(u\) between
\(\sqrt J\) and \(J\) has \(|B_{2u}|\le n^{o(1)}|B_u|\) by
telescoping. Use this \(B_u\) to bound the multiples in \(B_{2t}\);
varying size exponents are handled by subsequences. This proves
(3). In particular it is not necessary to extrapolate the
[general vector projection law](original-vector-projection-profile.md)
to powers on balanced inputs.

## 3. The integer lift and the number of possible rows

Take a triple from \(D_r(t)\) with \(\Delta y=qk\).
The three corresponding readings on \(X\) are
\[
  (\Delta x,\Delta x^2,\Delta f)=q^2(k,u,v),\qquad
  \begin{cases}
    u=2rk+\Delta y^2,\\
    v=f'(r)k+(3ar+b)\Delta y^2+aq\Delta y^3 .
  \end{cases}                                                       \tag{4}
\]
For fixed \(r\), (4) is injective on the actual triples.
The normalized readings satisfy the **same** congruence
\[
                v=(3ar+b)u+(c-3ar^2)k\bmod q.                       \tag{5}
\]
Indeed subtract \((3ar+b)u\) before reducing. For large \(q\)
the leading factors \(3a\) are units. For fixed \(k,u,v\):

* If \(q\nmid k\), there are at most **two** residues \(r\).
* If \(q\mid k\) but \((u,v)\not\equiv(0,0)\bmod q\), there
  is at most one.
* If all three vanish modulo \(q\), charge every row separately.
  This is the only multiple-row alias not paid by (5).

At a fixed integer \(k\), subtract a representative from the
whole stock, over **all rows**, to bound the number of pairs
\((u,v)\) by \(|H_{2t}\cap(q^2\mathbb Z)^2|\) via (4).
The doubly divisible pairs at that same \(k\) with \(q\mid k\)
are bounded by \(|H_{2t}\cap(q^3\mathbb Z)^2|\) by subtracting
a representative from that substock instead. These are counts of
actual distinct triples, not ordered tuple counts.

For \(k=0\), (3)–(5) therefore give
\[
  \sum_r |D_r(t)\cap\{\Delta y=0\}|
    \le n^{4+\lambda-4\beta+o(1)}
               +q\, n^{(2+\lambda-3\beta)_++o(1)}.                  \tag{6}
\]
For general \(k\), \(|k|\le 2tM/q^2\), hence there are
\(n^{2-2\beta+o(1)}\) possible integers in the range and only
\(n^{o(1)}\) multiples of \(q\), including the endpoint
\(\beta=2/3\). Consequently
\[
  \sum_r |D_r(t)\cap\{q\mid\Delta y\}|
    \le n^{6+\lambda-6\beta+o(1)}
               +q\, n^{(2+\lambda-3\beta)_++o(1)}.                  \tag{7}
\]
Even the alias exponents fit (2), since
\(2+\lambda-3\beta\le4+\lambda-5\beta\)
and \(2+\lambda-3\beta\le6+\lambda-7\beta\).
For any residue of \(\Delta y\), subtracting one member moves
all triples in it to \(D_r(2t)\) with \(q\mid\Delta y\),
so the entire stock costs at most \(q\) times this last bound.

Finally \(\sum_r |Y_r|^2\le n^{2-\beta+o(1)}\)
by the [all-grid estimate (2)](../checkpoints/original-critical-all-grids-and-raw-square-lifting.md),
including the diagonal. Thus a power-small fraction of rows
contains a power-small fraction of roots by Cauchy. Apply
Markov to (6),(7) and this second moment with any fixed positive
exponent slack; the rows below \(n^{1-\beta-\epsilon}\) contain
at most \(n^{1-\epsilon+o(1)}\) roots. Diagonalize to obtain
(2) with a common order and losses.

[Consequences and exact thinning](../checkpoints/original-jet-critical-rows.md)
· [finite checks](../experiments/original_jet_critical_rows.py)
