# C04 checkpoint 33 — one physical B09 character already gives subpower closing on the genuine two-port word

**Issue:** #25  
**Branch:** research/c04-codegree-transfer  
**Status:** PROVED coordinate-correct single-character closing theorem. Scalar eighth remains OPEN at the signed normalization/lower-bound ledger.

The existing C02 joint-holonomy theorem fixes three decorated edges of a genuine two-port common-boundary word and then uses both the additive B04 voltage selector and the physical multiplicative B09 selector to obtain only subpower many fourth edges.

The additive selector is not needed.

Let the four crossed transitions be
\[
e_1=(c_1,d_1),\quad
e_2=(c_2,d_2),\quad
e_3=(\bar c_2,\bar d_2),\quad
e_4=(\bar c_1,\bar d_1),
\]
with the two physical walks sharing ordered graph boundary \((a,b)\).  Write
\[
\nu(e)=\lambda(e)/\mu(e)\in\mathbf F_p^\times
\]
for the actual one-character B09 quotient phase.

Then on the cleaned generic carrier,
\[
\boxed{
e_1,e_2,e_3\text{ fixed},\qquad
\prod_{i=1}^4\nu(e_i)^{\epsilon_i}=1
\Longrightarrow
M^{o(1)}\text{ possibilities for }e_4.
}
\tag{1}
\]

No additive voltage coordinate, no target-row slice, and no second multiplicative character is used.

## 1. The original exact level fixes a subpower menu for the fourth source port

Fix \(e_1,e_2,e_3\).  The two-port geometry fixes:

- the common graph boundary roots \(a,b\);
- the second graph-center root \(y\);
- one companion root \(\bar y_2\) of the second center record;
- the original exact nonzero scalar level \(t_0\).

The missing center-record coordinates satisfy
\[
P(\bar x_2)-P(\bar y_1)
=
t_0-P(y)+P(\bar y_2)
=:L_{\bar r}.
\tag{2}
\]

If \(L_{\bar r}=0\), monotonicity/injectivity on the retained physical tail gives \(\bar x_2=\bar y_1\), forbidden by four-distinctness.  Hence \(L_{\bar r}\ne0\).

The binary cubic-difference divisor theorem therefore gives
\[
\boxed{
\#\{(\bar x_2,\bar y_1):P(\bar x_2)-P(\bar y_1)=L_{\bar r}\}
\le M^{o(1)}.
}
\tag{3}
\]

Thus the fourth source chord
\[
\bar c_1=(y,\bar y_1)
\]
belongs to an \(M^{o(1)}\)-sized menu.

## 2. The one physical Mellin character fixes the fourth quotient phase

At fourth-trace level the actual A03/B09 multiplicative selector is
\[
\boxed{
\prod_{i=1}^4\nu(e_i)^{\epsilon_i}=1,
}
\tag{4}
\]
with fixed orientation exponents \(\epsilon_i\in\{\pm1\}\).

After the first three edges are fixed, (4) uniquely prescribes
\[
\boxed{
\nu_4=
\left(
\prod_{i=1}^3\nu(e_i)^{\epsilon_i}
\right)^{-\epsilon_4}.
}
\tag{5}
\]

This uses exactly the one physical character audited by C03.

## 3. The common graph boundary removes the need for additive voltage

For every candidate source chord \(\bar c_1\) from (3), the fourth target chord has the form
\[
\bar d_1=(a,\bar v_1),
\]
because the first target root \(a\) is already the common graph boundary fixed by the first two edges.

Main commit 0301e7c6 proves on the live positive-tail B09 chart:
\[
\boxed{
\#\{\bar v_1:
\theta(\bar c_1;a,\bar v_1)=\nu_4\}
\le2.
}
\tag{6}
\]

The only vertical-constant resonance would force a positive transformed boundary root to equal the negative of a positive source root, so it is absent on this carrier.

Therefore each source candidate from (3) has only constantly many physical target chords compatible with the single multiplicative selector.

## 4. Recover the full fourth decorated edge

A selected target chord \((a,\bar v_1)\) does not by itself determine the full original neighboring record.  C02's fixed-\(t_0\) provenance theorem gives
\[
\boxed{
\#\{\text{original neighbor records above }(a,\bar v_1)
\text{ at fixed }t_0\}
\le M^{o(1)}.
}
\tag{7}
\]

Combining (3), (6), and (7) proves (1).

Every original-row, endpoint-disjoint, A02/B03 code, lift, first-prime, and orientation restriction only deletes completions.

## 5. Weighted one-character closing inequality

Let \(w(e)\ge0\) be arbitrary weights on decorated crossed transitions, with
\[
w(e)\le\beta,\qquad \sum_e w(e)=\mu.
\]

Then
\[
\boxed{
\sum_{\substack{
(e_1,e_2,e_3,e_4)\text{ common-boundary}\\
\prod_i\nu(e_i)^{\epsilon_i}=1}}
\prod_{i=1}^4w(e_i)
\le
M^{o(1)}\beta\mu^3.
}
\tag{8}
\]

Indeed, choose the first three edges freely.  For each triple, (1) leaves only \(M^{o(1)}\) fourth edges, whose total weight is at most \(M^{o(1)}\beta\).

The cyclic/reversed version also yields for one fixed decorated crossed edge \(e_*\):
\[
\boxed{
L_\nu(e_*)
\le
M^{o(1)}w(e_*)\beta\mu^2
\le
M^{o(1)}\beta^2\mu^2.
}
\tag{9}
\]

Thus a power-large fixed-edge book cannot survive inside the legitimate one-character common-boundary trace, even without imposing zero voltage.

## 6. Prefix-retained Bessel form

For one fixed decorated three-edge prefix \(\pi\), attach arbitrary Hilbert vectors \(v_{\pi,e}\) to eligible closing edges and set
\[
B_\pi(u)
=
\sum_{e:H_\nu(\pi,e)=u}v_{\pi,e}.
\]

The proof above works for every prescribed \(u\in\mathbf F_p^\times\), not only \(u=1\), and gives an \(M^{o(1)}\) fibre.  Hence
\[
\boxed{
\sum_{\pi,u}\|B_\pi(u)\|^2
\le
M^{o(1)}
\sum_{\pi,e}\|v_{\pi,e}\|^2.
}
\tag{10}
\]

The physical Mellin average selects \(u=1\).  There is no free additive holonomy coordinate left to synthesize.

## 7. Why this bypasses checkpoint 32

Checkpoint 32 correctly proves that if one decomposes the nonzero branch by additive holonomy \(H_\zeta\), then recombining many \(H_\zeta\)-blocks can cost the square root of their support size.

Checkpoint 33 never introduces \(H_\zeta\).

The common physical boundary supplies the target coordinate that the earlier joint \((\zeta,\nu)\) closing theorem used the voltage coordinate to recover.

The closing chain is therefore
\[
\boxed{
\text{exact }t_0
\to
\text{source-port menu}
\to
\text{one physical }\nu
\to
\text{fixed graph boundary}
\to
O(1)\text{ companion}.
}
\tag{11}
\]

So the additive-voltage synthesis obstruction is not an arithmetic obstruction to fourth-edge closing.

## 8. Remaining live task: signed normalization, not incidence

Checkpoint 33 does not by itself turn the positive common-boundary amplification into a scalar upper bound.

The remaining question is now precise:

> Does a fixed-power scalar excess force a correspondingly large one-character common-boundary fourth moment before absolute values remove the A03/B09 phase?

The only legitimate proof order is:

1. retain the A03 Mellin character average;
2. keep the two-port common-boundary operator before positive collapse;
3. expand the character-averaged square/fourth trace;
4. multiplicative orthogonality imposes exactly \(H_\nu=1\);
5. apply (8).

If this signed normalization ledger preserves the original reciprocal-row weights and the existing lower-bound exponent, the additive voltage split is unnecessary.

No global STATUS.md or HANDOFF.md edit is made.
