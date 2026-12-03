# B09/A02 scalar-source four-sector Haar ledger

**Status: PROVED exact physical frequency decomposition. Scalar eighth remains OPEN.**

This checkpoint refines the current original-positive-to-signed transfer into the
four disjoint spectral sectors which correspond exactly to the available
additive, Mellin and genuinely mixed operator toolkits.

Nothing is changed in the physical source:

- the original reciprocal-row walk weight
  \[
  \omega(W)=\frac1{N_{g(r)}^2N_{g(s)}N_{g(u)}}
  \]
  is kept;
- the actual outer records remain inside each physical walk;
- the phase is attached **before** the common-boundary sum and square;
- the complete Haar normalization is \(1/[p(p-1)]\).

No denominator is frozen and no A02 surrogate replaces the literal B09
multiplicative label.

## 1. Physical cells

Use the actual common-boundary cell masses
\[
A_b(h,q)\ge0,
\qquad
h\in\mathbf F_p,\quad q\in\mathbf F_p^\times,
\]
and
\[
K_{\xi,\chi}(b)
=
\sum_{h,q}A_b(h,q)e_p(\xi h)\chi(q).
\]

Put
\[
\mathcal Q
=
\sum_{b,h,q}A_b(h,q)^2,
\]
\[
S_h
=
\sum_{b,h}\left(\sum_qA_b(h,q)\right)^2,
\]
\[
S_q
=
\sum_{b,q}\left(\sum_hA_b(h,q)\right)^2,
\]
and
\[
\mathcal C
=
\mathcal C_{\rm pos}
=
\sum_b\left(\sum_{h,q}A_b(h,q)\right)^2.
\]

Full Haar Parseval is
\[
\frac1{p(p-1)}
\sum_{\xi,\chi}\|K_{\xi,\chi}\|_{HS}^2
=
\mathcal Q.
\tag{1}
\]

## 2. The four disjoint sectors

Define the normalized masses

\[
\mathcal V_{00}
=
\frac{\|K_{0,1}\|_{HS}^2}{p(p-1)},
\]
\[
\mathcal V_{+}
=
\frac1{p(p-1)}
\sum_{\xi\ne0}\|K_{\xi,1}\|_{HS}^2,
\]
\[
\mathcal V_{\times}
=
\frac1{p(p-1)}
\sum_{\chi\ne1}\|K_{0,\chi}\|_{HS}^2,
\]
and
\[
\mathcal V_{\rm mix}
=
\frac1{p(p-1)}
\sum_{\xi\ne0,\chi\ne1}
\|K_{\xi,\chi}\|_{HS}^2.
\]

These are respectively:

1. the joint trivial mode;
2. the **pure additive axis**;
3. the **pure Mellin axis**;
4. the genuinely **double-nontrivial mixed quadrant**.

Exact orthogonality gives

\[
\boxed{
\mathcal V_{00}
=
\frac{\mathcal C}{p(p-1)}.
}
\tag{2}
\]

The principal-Mellin slice over all additive frequencies is
\[
\frac{S_h}{p-1},
\]
so
\[
\boxed{
\mathcal V_{+}
=
\frac{S_h}{p-1}
-
\frac{\mathcal C}{p(p-1)}
=
\frac{pS_h-\mathcal C}{p(p-1)}.
}
\tag{3}
\]

The additive-zero slice over all multiplicative characters is
\[
\frac{S_q}{p},
\]
so
\[
\boxed{
\mathcal V_{\times}
=
\frac{S_q}{p}
-
\frac{\mathcal C}{p(p-1)}
=
\frac{(p-1)S_q-\mathcal C}{p(p-1)}.
}
\tag{4}
\]

Finally inclusion--exclusion gives
\[
\boxed{
\mathcal V_{\rm mix}
=
\mathcal Q
-\frac{S_h}{p-1}
-\frac{S_q}{p}
+\frac{\mathcal C}{p(p-1)}.
}
\tag{5}
\]

Therefore the exact physical ledger is
\[
\boxed{
\mathcal Q
=
\mathcal V_{00}
+\mathcal V_{+}
+\mathcal V_{\times}
+\mathcal V_{\rm mix}.
}
\tag{6}
\]

Every term is nonnegative because it is the square mass of an actual
disjoint Fourier sector.

## 3. Three effective supports

Define the genuine joint and marginal effective supports

\[
R_{h,q}
=
\frac{\mathcal C}{\mathcal Q},
\qquad
R_h
=
\frac{\mathcal C}{S_h},
\qquad
R_q
=
\frac{\mathcal C}{S_q}.
\tag{7}
\]

Here

- \(R_{h,q}\) measures the effective number of actual joint
  additive--Mellin cells;
- \(R_h\) measures the effective number of additive labels after summing the
  literal B09 label;
- \(R_q\) measures the effective number of literal B09 labels after summing
  the additive voltage.

By Cauchy,
\[
1\le R_h\le p,
\qquad
1\le R_q\le p-1,
\qquad
1\le R_{h,q}\le p(p-1).
\]

Equations (3)--(5) become

\[
\boxed{
\mathcal V_{+}
=
\frac{\mathcal C}{p-1}
\left(
\frac1{R_h}-\frac1p
\right),
}
\tag{8}
\]

\[
\boxed{
\mathcal V_{\times}
=
\frac{\mathcal C}{p}
\left(
\frac1{R_q}-\frac1{p-1}
\right),
}
\tag{9}
\]

and

\[
\boxed{
\mathcal V_{\rm mix}
=
\mathcal C
\left[
\frac1{R_{h,q}}
-\frac1{(p-1)R_h}
-\frac1{pR_q}
+\frac1{p(p-1)}
\right].
}
\tag{10}
\]

Thus a large joint support is not one undifferentiated failure mode.  Its
mass may be carried by the additive axis, the Mellin axis, or the genuinely
mixed quadrant, and those three cases require different physical upper
bounds.

## 4. Pointwise coherent-mode consequences on the two axes

The full-Haar normalization can obscure the fact that an axis contains only
\(O(p)\), rather than \(O(p^2)\), modes.

If
\[
R_h\le p/2,
\]
then (8) implies
\[
\sum_{\xi\ne0}\|K_{\xi,1}\|_{HS}^2
=
p\frac{\mathcal C}{R_h}-\mathcal C
\ge
\frac{p\mathcal C}{2R_h}.
\]
There are \(p-1\) nonzero additive frequencies, hence
\[
\boxed{
\max_{\xi\ne0}
\|K_{\xi,1}\|_{HS}^2
\ge
\frac{\mathcal C}{2R_h}.
}
\tag{11}
\]

Likewise, if
\[
R_q\le (p-1)/2,
\]
then
\[
\sum_{\chi\ne1}\|K_{0,\chi}\|_{HS}^2
=
\mathcal C\left(\frac{p-1}{R_q}-1\right),
\]
so
\[
\boxed{
\max_{\chi\ne1}
\|K_{0,\chi}\|_{HS}^2
\ge
\frac{\mathcal C}{2R_q}
}
\tag{12}
\]
for \(p\) sufficiently large (and with an absolute harmless adjustment for
the finitely small primes).

Thus the pure axes have the same coherent-mode scale
\(\mathcal C/R\) as the mixed transfer once their smaller mode count is
handled correctly.

## 5. Unconditional three-way nontrivial-sector split

Subtract the joint trivial mode from (6):
\[
\boxed{
\mathcal V_+
+\mathcal V_\times
+\mathcal V_{\rm mix}
=
\mathcal Q
-\frac{\mathcal C}{p(p-1)}.
}
\tag{13}
\]

Therefore at least one of the three genuine nontrivial sectors satisfies
\[
\boxed{
\max\{
\mathcal V_+,\mathcal V_\times,\mathcal V_{\rm mix}
\}
\ge
\frac13
\left(
\mathcal Q-\frac{\mathcal C}{p(p-1)}
\right).
}
\tag{14}
\]

In the synchronized-book regime
\[
R_{h,q}\le K\ll p,
\]
the trivial term is negligible relative to
\[
\mathcal Q=\mathcal C/R_{h,q}.
\]
Hence a polynomial fraction of the exact signed square mass must live in
one of the three operator classes already singled out by the physical
Fourier variables.

This is a stronger organizational statement than insisting in advance that
the double-nontrivial quadrant must carry the source.

## 6. Sharp axis models

The three-way split is necessary.

### Pure Mellin can carry all nontrivial mass

Fix one \(q_0\) and distribute mass uniformly over all additive labels:
\[
A(h,q_0)=P/p.
\]
Then every \(\xi\ne0\) coefficient vanishes.  Thus
\[
\mathcal V_+=\mathcal V_{\rm mix}=0,
\]
while the nonprincipal Mellin axis is positive.

This is exactly the additive-zero countermodel from the adversarial
double-nontrivial verifier.

### Pure additive can carry all nontrivial mass

Conversely distribute mass uniformly over all multiplicative labels and use
a nonuniform positive additive profile:
\[
A(h,q)=\frac{a_h}{p-1}.
\]
Every nonprincipal multiplicative character vanishes, so
\[
\mathcal V_\times=\mathcal V_{\rm mix}=0,
\]
and all nontrivial mass lies on the pure additive axis.

Hence neither pure axis may be discarded by a generic positivity argument.

## 7. Exact interface with the existing operator toolkits

The four-sector ledger tells us precisely what must be checked before any
existing upper is composed with the scalar source.

### Pure additive axis

A theorem used here must bound the **same**
\[
K_{\xi,1}
\]
after the real common-boundary projection and with the original outer
records retained.

A one-record additive resultant operator, a private-cycle Fourier
coordinate, or a vertex gauge is not automatically such a theorem.

### Pure Mellin axis

A theorem used here must bound
\[
K_{0,\chi}
\]
with the **literal physical B09 Mellin label** \(Q(W)\).

The A02 affine-center quotient
\[
\Delta A\,\Delta B/\Delta\Sigma
\]
is a different rational function and cannot be substituted.

### Mixed quadrant

A theorem used here must bound the same
\[
K_{\xi,\chi},
\qquad
\xi\ne0,\quad\chi\ne1,
\]
with both true physical labels retained before the boundary square.

The reverse-mixed B09 theorem is algebraically of the right
additive--Mellin type, but at the current historical first-prime scale
\(p=n^{2+o(1)}\) its completed \(O(p)\) source-plane bound gives no
polynomial port saving by simple compression.  A legal composition therefore
still needs the synchronized two-port / same-frequency structure.

## 8. Updated target

The scalar-source transfer should now be attacked sector by sector:

\[
\boxed{
\text{positive scalar source}
\longrightarrow
\begin{cases}
\text{pure additive axis},\\
\text{pure literal-B09 Mellin axis},\\
\text{double-nontrivial mixed quadrant},
\end{cases}
}
\tag{15}
\]
with the exact physical weights and projection order unchanged.

A successful closure may pay the three branches by different theorems.
There is no need to force all signed mass into the mixed quadrant, and there
is no license to replace one physical Fourier label by another merely to
fit a convenient operator estimate.


## 9. Synchronized \(K\)-book specialization: the two pure axes are negligible

On one root-private synchronized \(K\)-book, a fixed physical boundary fixes
the actual outer pair and leaves at most \(K-2\) center walks.

Consequently, for every fixed \((b,h)\), the multiplicative fibre contains
at most \(K\) occupied physical cells. By Cauchy,
\[
\left(\sum_qA_b(h,q)\right)^2
\le
K\sum_qA_b(h,q)^2.
\]
Summing gives
\[
\boxed{S_h\le K\mathcal Q.}
\tag{16}
\]

Likewise every fixed \((b,q)\) has at most \(K\) additive cells, so
\[
\boxed{S_q\le K\mathcal Q.}
\tag{17}
\]

Insert these into (5):
\[
\boxed{
\mathcal V_{\rm mix}
\ge
\mathcal Q
\left(
1-\frac K{p-1}-\frac Kp
\right).
}
\tag{18}
\]

At the historical first-prime scale
\[
p=n^{2+o(1)},
\qquad
K\le n,
\]
the error is \(n^{-1+o(1)}\). Hence
\[
\boxed{
\mathcal V_{\rm mix}
=
(1-o(1))\mathcal Q.
}
\tag{19}
\]

The two pure axes satisfy, separately,
\[
\mathcal V_+
\le
\frac{K}{p-1}\mathcal Q,
\qquad
\mathcal V_\times
\le
\frac Kp\mathcal Q,
\tag{20}
\]
up to the subtractive trivial term, so each is \(o(\mathcal Q)\).

This is the sector-by-sector form of the existing double-nontrivial verifier
on the synchronized book. It is recorded here to make the operator routing
explicit:

> on the actual book carrier, the signed \(\ell^2\) mass does **not** get
> trapped on the pure additive or pure Mellin axes. The live normalization
> loss is the positive-square-to-cell-square ratio
> \[
> R_{\rm eff}=\mathcal C/\mathcal Q\le K,
> \]
> not an additive-zero or principal-character leakage.

Thus future work on this branch should target the \(K\)-support loss / fixed
outer center geometry rather than searching for separate pure-axis
cancellation theorems.
