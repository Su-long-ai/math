# C01 checkpoint — A01 rank-one subtraction kills the multiplicative principal mode by an exact p^-2 factor

**Status: PROVED exact character diagonalization of A01 equation (18). The nonzero-frequency principal multiplicative mode is target-safe; only the genuine nonprincipal character block remains. Scalar eighth remains OPEN because coordinate-axis blocks and global nonprincipal row synthesis must still be inserted.**

A recent typing audit correctly observes that three apparently different
characters are in fact the same physical multiplicative character:

- the native product-difference character on
  \[
  c=(\Delta A)(\Delta B);
  \]
- A03's centered-residue character;
- the paired B09/cofactor character.

Therefore one must not claim two independent character averages.

However this does **not** leave the coherent scalar principal mode
uncontrolled.

The negative rank-one term already present in A01 equation (18) cancels the
principal multiplicative character almost completely.

Let
\[
S_{\gamma,\kappa}
=
\sum_{\substack{r,s\ne0\\rs=\kappa}}
|\widehat f(\gamma,r,s)|^2,
\qquad
\kappa\in\mathbf F_p^\times.
\tag{1}
\]

A01's exact nonzero-frequency Gram block is
\[
\mathcal Q_{\rm nz}
=
\frac1{p^3}
\sum_{\gamma,\kappa}
S_{\gamma,\kappa}^2
-
\frac{p+1}{p^5}
\sum_\gamma
\left(\sum_\kappa S_{\gamma,\kappa}\right)^2.
\tag{2}
\]

For multiplicative characters
\[
\chi\in\widehat{\mathbf F_p^\times},
\]
define
\[
\widetilde S_\gamma(\chi)
=
\sum_{\kappa\ne0}
S_{\gamma,\kappa}\overline{\chi(\kappa)}.
\tag{3}
\]

Then multiplicative Parseval gives the exact identity
\[
\boxed{
\mathcal Q_{\rm nz}
=
\frac1{p^3(p-1)}
\sum_\gamma
\sum_{\chi\ne1}
|\widetilde S_\gamma(\chi)|^2
+
\frac1{p^5(p-1)}
\sum_\gamma
|\widetilde S_\gamma(1)|^2.
}
\tag{4}
\]

Thus the principal character has coefficient
\[
\boxed{
\frac1{p^5(p-1)}
}
\tag{5}
\]
instead of the nonprincipal coefficient
\[
\boxed{
\frac1{p^3(p-1)}.
}
\tag{6}
\]

The rank-one subtraction has supplied an exact extra factor
\[
\boxed{p^{-2}}
\tag{7}
\]
on the principal mode.

Using only
\[
\|f\|_1\le1,
\qquad
\|f\|_2^2\le\frac{36p}{n^4},
\tag{8}
\]
the residual principal contribution in (4) is
\[
\boxed{
\ll \frac1{n^4},
}
\tag{9}
\]
well below the native \(n^{-2+o(1)}\) physical-energy target.

Therefore the same-character issue is resolved as follows:

> the native/B09 character may be used **once** on the nonprincipal block;
> the principal block does not need character cancellation because the
> original A01 rank-one subtraction already pays it.

---

## 1. Multiplicative Parseval

For every fixed \(\gamma\), multiplicative Fourier inversion on
\[
\mathbf F_p^\times
\]
gives
\[
\sum_{\kappa\ne0}S_{\gamma,\kappa}^2
=
\frac1{p-1}
\sum_{\chi}
|\widetilde S_\gamma(\chi)|^2.
\tag{10}
\]

The principal character satisfies
\[
\widetilde S_\gamma(1)
=
\sum_{\kappa\ne0}S_{\gamma,\kappa}.
\tag{11}
\]

Insert (10) into the first term of (2):
\[
\mathcal Q_{\rm nz}
=
\frac1{p^3(p-1)}
\sum_{\gamma,\chi}
|\widetilde S_\gamma(\chi)|^2
-
\frac{p+1}{p^5}
\sum_\gamma
|\widetilde S_\gamma(1)|^2.
\tag{12}
\]

Separate \(\chi=1\):
\[
\begin{aligned}
\mathcal Q_{\rm nz}
={}&
\frac1{p^3(p-1)}
\sum_{\gamma,\chi\ne1}
|\widetilde S_\gamma(\chi)|^2\\
&+
\left(
\frac1{p^3(p-1)}
-
\frac{p+1}{p^5}
\right)
\sum_\gamma|\widetilde S_\gamma(1)|^2.
\end{aligned}
\tag{13}
\]

The principal coefficient is
\[
\begin{aligned}
\frac1{p^3(p-1)}
-\frac{p+1}{p^5}
&=
\frac{p^2-(p+1)(p-1)}
     {p^5(p-1)}\\
&=
\boxed{
\frac1{p^5(p-1)}
}.
\end{aligned}
\tag{14}
\]

This proves (4).

---

## 2. Physical meaning of the nonprincipal block

By (1) and (3),
\[
\begin{aligned}
\widetilde S_\gamma(\chi)
&=
\sum_{\kappa\ne0}
\overline{\chi(\kappa)}
\sum_{\substack{r,s\ne0\\rs=\kappa}}
|\widehat f(\gamma,r,s)|^2\\
&=
\boxed{
\sum_{r,s\ne0}
\overline{\chi(rs)}
|\widehat f(\gamma,r,s)|^2.
}
\end{aligned}
\tag{15}
\]

Because
\[
\chi(rs)=\chi(r)\chi(s),
\]
this is exactly the one genuine multiplicative character already identified
in the native product / A03 / paired-B09 typing audit.

Equation (4) therefore does **not** introduce a second character.

It says that the original signed comparison itself splits into:

1. one genuine nonprincipal paired-character block;
2. one tiny principal residual already suppressed by \(p^{-2}\).

---

## 3. Crude principal bound

Put
\[
T_\gamma
=
\widetilde S_\gamma(1)
=
\sum_{r,s\ne0}
|\widehat f(\gamma,r,s)|^2.
\tag{16}
\]

Since
\[
|\widehat f(\gamma,r,s)|
\le
\|f\|_1
\le1,
\]
there are fewer than \(p^2\) nonzero pairs \((r,s)\), so
\[
\boxed{
T_\gamma\le p^2.
}
\tag{17}
\]

By full additive Parseval in the three code coordinates,
\[
\sum_{\gamma,r,s}
|\widehat f(\gamma,r,s)|^2
=
p^3\|f\|_2^2.
\tag{18}
\]

Hence
\[
\sum_\gamma T_\gamma
\le
p^3\|f\|_2^2
\le
\frac{36p^4}{n^4}.
\tag{19}
\]

Using (17),
\[
\sum_\gamma T_\gamma^2
\le
(\max_\gamma T_\gamma)
\sum_\gamma T_\gamma
\le
\frac{36p^6}{n^4}.
\tag{20}
\]

Therefore the principal term in (4) is
\[
\begin{aligned}
\mathcal Q_{\rm princ}
&=
\frac1{p^5(p-1)}
\sum_\gamma T_\gamma^2\\
&\le
\frac{36p}{(p-1)n^4}.
\end{aligned}
\]

Thus
\[
\boxed{
\mathcal Q_{\rm princ}
\ll
n^{-4}.
}
\tag{21}
\]

No row equidistribution, harmonic-row bound, or character cancellation is
used.

---

## 4. Why this resolves the apparent principal-mode obstruction

If one first discards the negative term in (2), then summing the physical
product label coherently does indeed project onto
\[
\chi=1
\]
with coefficient
\[
p^{-3}(p-1)^{-1}.
\]

That positive-majorant route loses the whole character saving.

But the actual lower comparison is signed.  Its second term is not an
optional correction: algebraically it removes
\[
1-p^{-2}
\]
of the principal multiplicative mode.

So the conclusion
\[
\text{“same character => only principal mode remains => no character route”}
\]
is valid only **after an illegitimate positivity step** that drops the
rank-one subtraction.

At the exact signed level, the correct conclusion is the opposite:

\[
\boxed{
\text{principal is already paid; nonprincipal is the only live character
block.}
}
\tag{22}
\]

---

## 5. Compatibility with the fixed-row nonprincipal C4 theorem

C01 has now proved, on every fixed original row pair, that the native
nonprincipal product-character fourth trace has constant rooted closing
degree and
\[
\frac1{p-1}
\sum_{\chi}
\|M_\chi^{g,h}\|_{S_4}^4
\ll
\frac{M^{o(1)}}{n^8\max(G,H)}.
\tag{23}
\]

The earlier concern was that this character average could not be used for
the scalar principal mode because the same \(\chi\) already labels the
native product.

Equation (4) removes that concern.

The nonprincipal \(\chi\) in (23) is exactly the block that remains in the
true signed A01 comparison.

It must not be averaged a second time; it only has to be placed correctly
through the cross-row synthesis.

---

## 6. Coordinate-axis caveat

Equation (2), hence (4), is the block where all dual \(A,B\) frequencies are
nonzero.

A01 explicitly records the coordinate-axis blocks separately.

This checkpoint does **not** claim those axes are canceled by (14).

They must stay on their existing zero-axis/rank-one ledgers.

The result here is:

\[
\boxed{
\text{inside the completely nonzero dual block, the multiplicative principal
mode is target-safe.}
}
\tag{24}
\]

---

## 7. Updated owner target

The live nonzero-frequency problem is now exactly
\[
\boxed{
\mathcal Q_{\rm np}
=
\frac1{p^3(p-1)}
\sum_{\gamma}
\sum_{\chi\ne1}
\left|
\sum_{r,s\ne0}
\overline{\chi(rs)}
|\widehat f(\gamma,r,s)|^2
\right|^2.
}
\tag{25}
\]

This is the same physical nonprincipal paired B09/cofactor character block
already being typed by C05.

Therefore:

- do not seek a principal-character cancellation theorem;
- do not introduce another independent \(\chi\);
- do not drop the negative rank-one term before the multiplicative Fourier
  diagonalization.

The next C01 step is only the **cross-row placement of the one surviving
nonprincipal character**, with the original reciprocal-row weights.

If C05's vertex-to-cofactor Bessel factorization applies to (25), the
principal-mode obstacle is gone and its middle-operator norm is the only
remaining nonzero-frequency issue.

No global STATUS/HANDOFF edit is made.
