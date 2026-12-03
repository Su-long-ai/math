# B09/A02 closed-word placement — all nondistinguished phases are Hilbert diagonal, but the shared projector gives no free \(p\)-power

**Status: PROVED closed-word Hilbert placement + exact recombination barrier. Scalar eighth remains OPEN.**

This checkpoint extends the two-transition placement lemma from one
eight-root covariance atom to an arbitrary bounded physical closed word.

It separates two issues which must not be conflated:

1. **phase placement:** the literal B09 character, graph-gap Fourier phase,
   exact-level carry and A02/B03 decorations on every nondistinguished edge
   can all be kept without replication or norm loss;
2. **projector normalization:** the one shared graph-gap projector for the
   closed word does not by itself create a net \(p^{-1}\) scalar saving after
   synthesis.

The first issue is now closed. The second is the already-genuine
shared-projector barrier: any remaining gain must be an operator/geometry
gain between the two physical ports, not another Fourier normalization.

## 1. One distinguished physical B09 edge

Let
\[
\mathcal C=(e_0,e_1,\ldots,e_{\ell-1})
\]
be one genuine bounded closed physical word, with all exact role and root
compatibility retained.

Choose \(e_0\) as the distinguished B09 transition. Write its physical source
chord as \(c\) and target chord as \(d\).

Put **all other physical variables**
\[
m=(e_1,\ldots,e_{\ell-1},
\text{opposite transition, exact lifts, A02/B03 labels, rows, carries},\ldots)
\]
into one common Hilbert basis \(\mathcal H_c\).

For every forward target \(d\), define
\[
a_{c,d}\in\mathcal H_c
\]
by placing the physical coefficient in exactly those coordinates \(m\) for
which \((c,d;m)\) is a valid closed word, and zero elsewhere.

No support compatibility needs to factor as a product. It is encoded by zeros
in the same Hilbert space.

Every physical closed-word realization is represented exactly once, so this
is not a copy map.

## 2. All other B09 characters are one diagonal unitary

Let the word carry the one physical multiplicative character \(\chi\).

For each nondistinguished B09 factor write its literal phase as
\[
\theta_i(m).
\]
The product
\[
\prod_{i=1}^{\ell-1}\chi(\theta_i(m))^{\varepsilon_i}
\]
depends only on the Hilbert coordinate \(m\), not on the distinguished target
\(d\).

Thus
\[
\boxed{
(U_{\chi,c}v)(m)
=
\left[
\prod_{i=1}^{\ell-1}
\chi(\theta_i(m))^{\varepsilon_i}
\right]v(m)
}
\tag{1}
\]
is a diagonal unitary on \(\mathcal H_c\).

Therefore
\[
\boxed{
\left\|
\sum_d
U_{\chi,c}a_{c,d}\,
\chi(\theta_0(c,d))^{\varepsilon_0}
\right\|
=
\left\|
\sum_d
a_{c,d}\,
\chi(\theta_0(c,d))^{\varepsilon_0}
\right\|.
}
\tag{2}
\]

One physical character is enough for the entire word. No second character,
phase menu, or fixed denominator is introduced.

## 3. All nondistinguished graph-gap phases are the same kind of unitary

Closed graph geometry supplies one genuine identity
\[
\sum_{i=0}^{\ell-1}\sigma_i r_i=0.
\tag{3}
\]
Its Fourier expansion is
\[
1_{\{\sum_i\sigma_i r_i=0\}}
=
\frac1p
\sum_{\xi\in\mathbf F_p}
\prod_i e_p(\xi\sigma_i r_i).
\tag{4}
\]

For \(i\ge1\), \(r_i\) is a function of \(m\). Hence
\[
\boxed{
(V_{\xi,c}v)(m)
=
\left[
\prod_{i=1}^{\ell-1}
e_p(\xi\sigma_i r_i(m))
\right]v(m)
}
\tag{5}
\]
is diagonal unitary.

For each fixed \((\chi,\xi)\),
\[
U_{\chi,c}V_{\xi,c}
\]
is a common unitary which may be moved after the distinguished \(d\)-sum.

The distinguished transform is therefore exactly
\[
\boxed{
B_{\chi,\xi}(c)
=
\sum_d
a_{c,d}\,
\chi(\theta_0(c,d))^{\varepsilon_0}
e_p(\xi\sigma_0 r_0(d)),
}
\tag{6}
\]
up to a Hilbert unitary.

## 4. Exact-level carry and all deterministic physical selectors commute too

The genuine integer carry Fourier factors from exact-level matching split
edgewise. Every carry factor on a nondistinguished edge is another diagonal
unitary on \(m\).

Likewise any deterministic selector on

- original rows \(g,h\);
- exact scalar level;
- A02 transition code;
- B03 path code;
- first-prime provenance;
- endpoint-disjointness;
- exact lifts;
- graph colours and paid exceptional branches

is a diagonal projection on the same physical Hilbert basis.

Thus the entire nondistinguished word may be kept **before** the B09 norm is
taken.

## 5. The all-target-row five-fibre theorem lifts verbatim to the whole word

For the distinguished B09 edge, main already proves
\[
(c,r_0(d),\theta_0(c,d))
\Longrightarrow
\#\{d\}\le5M^{o(1)}
\tag{7}
\]
across all target rows.

Since the coefficient \(a_{c,d}\) is allowed to be Hilbert-valued, the exact
same character × graph-gap Plancherel calculation gives
\[
\boxed{
\sum_{c,\chi,\xi}
\|B_{\chi,\xi}(c)\|^2
\le
5M^{o(1)}p(p-1)
\sum_{c,d}\|a_{c,d}\|^2.
}
\tag{8}
\]

Equivalently, in the synthesis normalization
\[
\widetilde B_{\chi,\xi}
=
\frac{B_{\chi,\xi}}{p\sqrt{p-1}},
\]
\[
\boxed{
\sum_{c,\chi,\xi}
\|\widetilde B_{\chi,\xi}(c)\|^2
\le
\frac{5M^{o(1)}}p
\sum_{c,d}\|a_{c,d}\|^2.
}
\tag{9}
\]

The right side retains the original physical measure. For an eight-root
covariance atom this is
\[
\frac{|z_{\rm atom}|^2}{n^4N_gN_h},
\]
exactly once.

No denominator has been frozen, no scalar variable has been replaced, and no
crossed-row population appears.

## 6. Why (9) is not yet a scalar \(p^{-1}\) saving

The closed word has **one** physical graph-gap delta, hence one shared
frequency \(\xi\).

Suppose the scalar contraction reconstructs the projector by
\[
\mathcal S
=
\frac1p\sum_\xi \mathcal S_\xi.
\tag{10}
\]
If the complementary side of the contraction is left unnormalized, Parseval
places squared energy \(p\) there. Cauchy gives
\[
\sqrt{p^{-1}}\sqrt p=1.
\tag{11}
\]

The same statement with the one physical multiplicative character is the
shared-projector identity
\[
\sum_r\langle u_r,v_r\rangle
=
\frac1{|G|}
\sum_{\gamma\in\widehat G}
\langle U_\gamma,V_\gamma\rangle.
\tag{12}
\]
Separate Plancherel on the two ports cancels the group size exactly.

Thus (9) is a correct **one-port square-function estimate**. It is not, by
itself, an extra factor \(p^{-1}\) in the final scalar pairing.

This is consistent with the private-cycle no-go: a target-specific attached
cycle may make the synthesis-normalized one-port square function look small,
but inverse synthesis pays the reciprocal frequency energy.

## 7. Sharp abstract saturation

Take a finite abelian group \(G\) of size \(q\), Hilbert families \(u_r,v_r\),
and the physical diagonal pairing
\[
\mathcal B=\sum_r\langle u_r,v_r\rangle.
\]
Let
\[
U_\gamma=\sum_r u_r\gamma(r),
\qquad
V_\gamma=\sum_r v_r\gamma(r).
\]
Then
\[
\mathcal B
=
\frac1q\sum_\gamma
\langle U_\gamma,V_\gamma\rangle.
\]
Parseval gives
\[
\sum_\gamma\|U_\gamma\|^2=q\sum_r\|u_r\|^2,
\qquad
\sum_\gamma\|V_\gamma\|^2=q\sum_r\|v_r\|^2.
\]
Hence
\[
|\mathcal B|
\le
\left(\sum_r\|u_r\|^2\right)^{1/2}
\left(\sum_r\|v_r\|^2\right)^{1/2},
\tag{13}
\]
with no \(q\)-power.

A one-cell example makes (13) an equality. Therefore no proof using only

- the one shared graph-gap/character projector;
- one-port Bessel/Plancherel;
- and final Cauchy

can produce the missing scalar power.

## 8. Exact frontier after the moving-denominator audit

The moving-denominator phase itself is no longer the typing obstruction.

The following arrows are now rigorous:

\[
\boxed{
\begin{array}{c}
\text{literal A02 moving quotient}\\
\downarrow\\
\text{exact additive transport, no frozen denominator}\\
\downarrow\\
\text{true fixed-level scalar source: diagonal gauge}
\end{array}
}
\]

\[
\boxed{
\text{literal B09 phases on the whole closed word}
\;\longrightarrow\;
\text{one distinguished all-row transform}
\times
\text{Hilbert diagonal unitaries}.
}
\]

\[
\boxed{
\text{original row weights}
\;\longrightarrow\;
\frac1{n^4N_gN_h}
\text{ unchanged}.
}
\]

The remaining scalar theorem must therefore improve the **two-port / center
operator norm** after the shared transform, or exploit an additional genuinely
independent physical selector.

A second use of the same graph-gap projector, a private attached cycle, or a
self-quotient Mellin expansion cannot supply the missing power.
