# Two-star LCM reconstruction and the packet-concentration frontier

**Status: PROVED weighted GCD/CRT dichotomy. Scalar eighth remains OPEN only after a new packet-concentration branch is isolated.**

This note continues
\`notes/main-common-private-packet-secant-star.md\`.

After the hard-fresh reductions and starwise selector compression, each
retained target row \(F\) carries one fixed private prime-power packet
\[
B_F>R
\]
on all of its retained incoming edges \(E\to F\), with
\[
B_Fs(E,F)\equiv c_F d_E^{-1}\pmod{B_F},
\qquad
c_F=-Q_F/m_F\in(\mathbf Z/B_F\mathbf Z)^\times.
\tag{1}
\]

The point of the present note is that two such stars are enough to recover
the **exact** anchor defect as soon as their least common multiple crosses
the physical defect height.  The complementary small-LCM target pairs are
controlled by the critical GCD-matrix spectral theorem.

---

## 1. Two normalized secant residues recover the anchor modulo the LCM

Fix two retained target stars
\[
(F,B_F),\qquad (G,B_G)
\]
and one common physical anchor \(E\) lying in both incoming stars.

From (1), the two actual normalized secant residues determine
\[
d_E\bmod B_F,
\qquad
d_E\bmod B_G.
\tag{2}
\]

Because the data come from one literal integer \(d_E\), the two congruences
are automatically compatible on
\[
\gcd(B_F,B_G).
\]
Therefore they determine one residue class
\[
\boxed{
d_E\bmod L_{F,G},
\qquad
L_{F,G}:=\operatorname{lcm}(B_F,B_G).
}
\tag{3}
\]

No coprimality assumption between \(B_F\) and \(B_G\) is needed.

---

## 2. Large LCM gives an exact anchor-defect receiver

Let
\[
H_d
\]
be a fixed polynomial-height bound for every occurring ordinary defect:
\[
|d_E|\le H_d=O(M)
\]
after absorbing the fixed cubic-model constants.

If
\[
\boxed{L_{F,G}>2H_d,}
\tag{4}
\]
then the congruence class in (3) contains at most one integer in the
physical interval
\[
[-H_d,H_d].
\]
Hence the two normalized secant residues determine the **exact**
integer \(d_E\).

For a fixed exact nonzero defect, the all-curves moment-plane vertical-line
receiver gives at most
\[
M^{o(1)}n
\]
true rows at exact level \(t\).  Therefore
\[
\boxed{
\#\left\{
E:
\begin{array}{l}
B_Fs(E,F)\equiv\xi_F\pmod{B_F},\\
B_Gs(E,G)\equiv\xi_G\pmod{B_G}
\end{array}
\right\}
\le M^{o(1)}n
}
\tag{5}
\]
whenever (4) holds.

Thus the large-LCM two-star sector already has the desired exact-defect
codegree.

---

## 3. GCD kernel detects precisely the small-LCM sector

For arbitrary positive integers \(B,C\),
\[
\frac{\gcd(B,C)}{\sqrt{BC}}
=
\frac{\sqrt{BC}}{\operatorname{lcm}(B,C)}.
\tag{6}
\]

On the retained hard stars
\[
B,C>R.
\]
Therefore every pair satisfying
\[
\operatorname{lcm}(B,C)\le H
\]
obeys
\[
\boxed{
\frac{\gcd(B,C)}{\sqrt{BC}}
\ge
\frac{R}{H}.
}
\tag{7}
\]

Now group the target stars by their packet values.  Give the target \(F\)
an arbitrary nonnegative mass \(x_F\) inherited from the original weighted
edge family, and put
\[
a_B
=
\sum_{F:B_F=B}x_F.
\tag{8}
\]

The Bondarenko--Seip critical GCD-matrix spectral theorem
(arXiv:1402.0249, Eq. (19)) gives, for the distinct occurring packet values,
\[
\boxed{
\sum_{B,C}
a_Ba_C
\frac{\gcd(B,C)}{\sqrt{BC}}
\le
M^{o(1)}
\sum_B a_B^2.
}
\tag{9}
\]

The theorem is genuinely coefficient-weighted; it is a spectral-norm
bound, not merely an unweighted GCD sum.

Combining (7) and (9),
\[
\boxed{
\sum_{\substack{B,C\\\operatorname{lcm}(B,C)\le H}}
a_Ba_C
\le
M^{o(1)}
\frac{H}{R}
\sum_Ba_B^2.
}
\tag{10}
\]

This estimate is valid for the actual nonnegative target masses; no
uniformization of the stars is required.

---

## 4. Effective packet support dichotomy

Put
\[
W=\sum_Ba_B,
\qquad
Q_{\rm pkt}=\sum_Ba_B^2,
\qquad
N_{\rm pkt}:=\frac{W^2}{Q_{\rm pkt}}.
\tag{11}
\]

Equation (10) becomes
\[
\boxed{
\frac{
\text{target-pair mass with }\operatorname{lcm}(B,C)\le H
}{W^2}
\le
M^{o(1)}
\frac{H}{R\,N_{\rm pkt}}.
}
\tag{12}
\]

Take
\[
H=2H_d.
\]

Then one of two things happens.

### A. Broad packet support

If
\[
\boxed{
N_{\rm pkt}
\gg
M^{o(1)}\frac{H_d}{R},
}
\tag{13}
\]
the small-LCM target-pair mass is a strict small fraction.  A positive
fraction of the target-pair mass therefore satisfies
\[
\operatorname{lcm}(B_F,B_G)>2H_d,
\]
and every common-anchor two-star cell on that sector has the exact
\(M^{o(1)}n\) defect fibre (5).

### B. Packet concentration

If the broad conclusion is unavailable, then necessarily
\[
\boxed{
N_{\rm pkt}
\lesssim
M^{o(1)}\frac{H_d}{R}.
}
\tag{14}
\]

Thus all failure of the two-star CRT reconstruction has been isolated as a
single positive concentration statement for the **target-attached physical
packet**.

This is substantially narrower than concentration of the original
record-dependent prime vector: the packet is a divisor of one literal row
defect and is common across a whole retained star.

---

## 5. Critical-height interpretation

On a hard exact-level roster of size \(U\), the bidirectional radical
theorem permits
\[
R=\frac{U}{n^{1+\eta}}
\]
for arbitrary fixed small \(\eta>0\), at power-small deletion cost.

Hence the packet-concentration threshold is
\[
\boxed{
N_{\rm pkt}
\lesssim
M^{o(1)}
\frac{H_dn^{1+\eta}}{U}.
}
\tag{15}
\]

At the historical critical scale
\[
H_d\asymp M\asymp n^2,
\qquad
U\asymp n^2,
\]
this is
\[
N_{\rm pkt}\lesssim n^{1+\eta+o(1)}.
\tag{16}
\]

So the formerly arbitrary secant/prime-vector residual has been reduced,
at the critical height, to roughly **linear effective support in common
target packets**.

This is exactly the scale at which one additional physical incidence or
nonprincipal character theorem can plausibly supply the remaining
old-\(p\) factor.

---

## 6. Why the two-star theorem is normalization-safe

Nothing in (1)--(16) changes the original edge masses.

The only operations are:

1. starwise partition by one target-attached divisor packet, losing only
   \(M^{o(1)}\);
2. a coefficient-weighted GCD spectral inequality on the resulting target
   packet masses;
3. CRT on two already-existing normalized secant residues;
4. the original exact vertical-line moment-plane receiver.

Thus the statement does not:

- count a prime selector twice;
- introduce a new root-scale prime bank;
- interchange the old \(p\)-scale with a native \(q\)-scale;
- drop reciprocal-row weights;
- or replace independent outer records by the same outer record.

The remaining use of (5) in a scalar estimate must still respect the
existing direct-sum/outer-record ledger; the present theorem supplies the
correct fibre, not a claim that every replication factor is automatically
free.

---

## 7. Canonical successor

The broad-packet branch now has exact two-star anchor recovery.

The only new obstruction is the concentrated packet regime
\[
N_{\rm pkt}
\lesssim
M^{o(1)}H_d/R.
\]

A useful next theorem should therefore attack **one fixed or
near-fixed packet value \(B\)** carrying large target mass, using the
already available physical identities
\[
B\mid d_F,
\qquad
3S_FQ_F\equiv2t\pmod B,
\qquad
4K_F\equiv Q_F^2\pmod B,
\tag{17}
\]
together with the original row weights.

Equivalently, prove that a packet-heavy target family either

1. has target-scale weighted mass;
2. lies on a paid bounded-degree exact carrier; or
3. produces a legal nonprincipal character/spectral saving modulo the
   common composite modulus \(B\).

No further prime-vector entropy theorem is needed before resolving this
packet-concentration branch.
