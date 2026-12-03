# C08 checkpoint 14 — a shared graph-gap/character projector gives no net one-port Hilbert--Schmidt power saving

**Status: PROVED normalization no-go for the immediate successor proposed by
main \`f1b0fc0\`.**

Main's two-port normal form
\[
M=XDY,\qquad
\Theta_{\rm all}=\|M\|_{HS}^2
\]
is a correct and valuable typing improvement: the full center record and
cross-code remain in the intermediate Hilbert space, so one need not flatten
a closed word into “prefix + closing edge”.

However, this factorization does **not** make the \(p^{-1}\) factor from the
graph-gap closure projector available independently on one port.

There is one physical graph-gap delta for the whole closed word and one
physical multiplicative-character selector for the whole B09/A03 word.
If one assigns the full projector normalization to the left analysis map,
the complementary right synthesis has the reciprocal frequency energy.
After Cauchy--Schwarz the group size cancels exactly.

Thus:

> the two-port HS factorization removes prefix-copy typing, but the genuine
> shared graph-gap/character projector alone does not create a net
> \(p^{-1}\) (or \((p-1)^{-1}\)) saving in the HS product.

The fixed-source \(O(1)\) \((\text{graph gap},\theta)\)-fibre theorem is still
useful: it removes local cell multiplicity.  It does not by itself produce
an additional power of \(p\).

## 1. Abstract shared-projector identity

Let \(G\) be a finite abelian group of size \(q\).  Let
\[
u=(u_r)_{r\in G},\qquad
v=(v_r)_{r\in G}
\]
be Hilbert-valued coefficient families.

The physical equality selector is
\[
1_{\{r=s\}}
=
\frac1q\sum_{\gamma\in\widehat G}
\gamma(r)\overline{\gamma(s)}.
\]

Define unnormalized transforms
\[
U_\gamma=\sum_r u_r\gamma(r),
\qquad
V_\gamma=\sum_r v_r\gamma(r).
\]

Then the physical diagonal pairing is exactly
\[
\boxed{
\sum_r\langle u_r,v_r\rangle
=
\frac1q\sum_\gamma
\langle U_\gamma,V_\gamma\rangle.
}
\tag{1}
\]

Parseval gives
\[
\sum_\gamma\|U_\gamma\|^2
=
q\sum_r\|u_r\|^2,
\qquad
\sum_\gamma\|V_\gamma\|^2
=
q\sum_r\|v_r\|^2.
\tag{2}
\]

Therefore Cauchy in (1) yields
\[
\boxed{
\left|
\sum_r\langle u_r,v_r\rangle
\right|
\le
\left(\sum_r\|u_r\|^2\right)^{1/2}
\left(\sum_r\|v_r\|^2\right)^{1/2}.
}
\tag{3}
\]

There is no factor \(q^{-1/2}\) or \(q^{-1}\).

## 2. Why putting the whole projector on one side is only bookkeeping

Write
\[
\widetilde U_\gamma=\frac1qU_\gamma.
\]
Then
\[
\sum_\gamma\|\widetilde U_\gamma\|^2
=
\frac1q\sum_r\|u_r\|^2.
\tag{4}
\]

This looks like a \(q^{-1}\) squared-energy gain.

But (1) becomes
\[
\sum_r\langle u_r,v_r\rangle
=
\sum_\gamma
\langle\widetilde U_\gamma,V_\gamma\rangle.
\]
The complementary side has
\[
\sum_\gamma\|V_\gamma\|^2
=
q\sum_r\|v_r\|^2.
\tag{5}
\]

Hence
\[
\sqrt{q^{-1}}\sqrt q=1.
\]

The apparent one-port gain is exactly canceled by synthesis on the other
port.

The symmetric unitary normalization
\[
q^{-1/2}U_\gamma,\qquad q^{-1/2}V_\gamma
\]
makes the same fact manifest: both transforms are isometries and there is
no power saving.

## 3. The same calculation with bounded physical cells

Suppose each Fourier/character cell contains at most \(C_L\) physical left
edges and at most \(C_R\) physical right edges.

Then the corresponding square-function bounds have the form
\[
\sum_\gamma\|U_\gamma\|^2
\le
qC_L E_L,
\]
\[
\sum_\gamma\|V_\gamma\|^2
\le
qC_R E_R,
\]
where \(E_L,E_R\) are the raw edge coefficient \(\ell^2\) energies.

Insert these into the one shared projector (1):
\[
\boxed{
|\mathcal B|
\le
\sqrt{C_LC_R}\,
E_L^{1/2}E_R^{1/2}.
}
\tag{6}
\]

Again the entire group size \(q\) cancels.

So replacing an \(O(n)\) physical fibre by the C05 constant fibre is a real
local improvement, but it is a **multiplicity** improvement, not a fresh
Fourier power.

## 4. Apply this to the actual graph-gap × one-character transform

For a closed B04 graph word there is one genuine additive selector
\[
\sum_e\varepsilon_e r_e=0.
\]
Its character group has size
\[
p.
\]

The A03/B09 scalar branch also supplies exactly one physical multiplicative
character.  Its group has size
\[
p-1.
\]

Together, the shared transform group has size
\[
q=p(p-1).
\]

C05 proves that for one fixed physical source chord,
\[
(\text{target graph gap }r,\ \theta=\lambda/\mu)
\]
has at most
\[
5M^{o(1)}
\]
physical target chords across all target rows.

Thus one port has an excellent local cell bound.

But the graph-gap delta and the multiplicative character are shared by the
two sides of the HS/common-boundary pairing.  Applying (6) gives only
\[
\boxed{
|\mathcal B_{\rm HS}|
\ll
M^{o(1)}
E_L^{1/2}E_R^{1/2},
}
\tag{7}
\]
not
\[
p^{-1}E_L^{1/2}E_R^{1/2}.
\]

This is the exact answer to the immediate normalization question posed in
main \`f1b0fc0\`.

## 5. Sharp finite regression

The standard-library regression
\[
\texttt{experiments/c08\_shared\_projector\_hs\_cancellation.py}
\]
(commit \`48997534acdc526a1f246732f4b7bccc57f92d37\`)
uses a one-cell extremizer on \(\mathbf Z/p\mathbf Z\).

For that example,

- the physical diagonal pairing equals \(1\);
- the left transform normalized by \(1/p\) has squared energy \(1/p\);
- the unnormalized right synthesis has squared energy \(p\);
- Cauchy is exact:
  \[
  \sqrt{(1/p)p}=1.
  \]

So no argument using only “one shared projector + separate one-port
Parseval/Bessel + Cauchy” can recover a net \(p^{-1}\) factor.

## 6. What the two-port normal form still buys

The no-go above does **not** undo main \`f1b0fc0\`.

The exact factorization
\[
M=XDY
\]
still proves that prefix replication is an artifact of one flattening.
The full center record can remain in the intermediate Hilbert state.

It also identifies the correct remaining norm: a non-Fourier port/load norm
inside \(X\) or \(Y\), not the number of Fourier modes.

For one fixed exact level \(t\), define
\[
J_t
=
\sum_{\text{records }R}
\frac1{N_{g(R)}^2}
=
\sum_g\frac{C_g(t)}{N_g^2}.
\tag{8}
\]

A01's fixed-translation partner theorem gives
\[
C_g(t)\le D\,N_g,
\qquad
D=M^{o(1)}.
\]
Therefore
\[
\boxed{
J_t
\le
D
\sum_{g:C_g(t)>0}\frac1{N_g}
=
M^{o(1)}H_p(t).
}
\tag{9}
\]

For either raw two-port edge set,
\[
\sum_{(R,S)}\frac1{N_{g(R)}^2N_{g(S)}^2}
\le
J_t^2.
\tag{10}
\]

So after the constant-cell graph-gap/character analysis has removed local
companion multiplicity, a proof which treats the two ports separately can
at best reduce to the genuine **harmonic-row load**
\[
H_p(t),
\]
not eliminate it by projector normalization.

This matches C06's independently derived obstruction quantity.

## 7. Consequence for the current frontier

The current picture is now internally consistent:

- \`f1b0fc0\`: prefix-copy is not intrinsic;
- C05: the physical one-port \((r,\theta)\) cell is \(O(1)\);
- this checkpoint: the one shared projector gives no net \(p\)-power after
  two-port synthesis;
- C06: a power-large harmonic-row obstruction forces a superlinear
  fixed-level record family;
- C08 checkpoint 13: a scalar power failure can be localized to the same
  exact level while keeping shared-root energy relatively light.

Therefore the next useful theorem must exploit **interaction between the two
ports / center state**, or use an additional genuinely independent physical
selector.  Reapplying one-port Parseval with the same graph-gap/character
indices cannot close the exponent.

The clean remaining choices are:

1. use the center/cross-code state in \(D\) to prove a stronger two-port
   operator bound than separate Cauchy;
2. on the fixed-edge-book successor, use B03/C02/B04 return-code structure
   to make the two ports algebraically dependent;
3. combine the harmonic-row inverse with the same-level shared-root-light
   matching from C08 checkpoint 13 to force a cycle-rich selector family.

No scalar-eighth closure is claimed.
