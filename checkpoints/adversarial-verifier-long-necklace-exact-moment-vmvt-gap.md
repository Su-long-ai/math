# Adversarial verifier — exact witness moments determine the normalized code; the \(C_6\) high-dyad sector is paid

**Status:** CORRECTED theorem.  
**Correction:** an earlier version of this checkpoint incorrectly paid two
extra anchor seeds \(a_0,b_0\). The normalized induced-necklace code is
already determined by the actual complementary witness stream. The corrected
count is \(M^{o(1)}n^{4k-6}\), not \(M^{o(1)}n^{4k-4}\).

This correction materially improves the first long case \(k=3\).

---

## 1. Literal code and actual witness records

Orient the normalized induced \(2k\)-cycle exactly as in the repository:
\[
X_iY_i,\qquad X_iY_{i-1},
\qquad i\pmod k,
\]
and keep
\[
z=t-X_0+Y_0,\qquad
h_i=X_i-X_0,\qquad
g_i=Y_i-Y_0,
\qquad h_0=g_0=0.
\tag{1}
\]

The endpoint-private physical edge records are
\[
e_{2i}=(a_i,b_i,v_{2i},u_{2i}),
\qquad
e_{2i+1}=(a_{i+1},b_i,v_{2i+1},u_{2i+1}),
\tag{2}
\]
all at the same exact level \(t\).

Put
\[
X_i=P(a_i),\qquad Y_i=P(b_i),
\]
and define the **actual witness score difference**
\[
\boxed{
R_j:=P(v_j)-P(u_j).
}
\tag{3}
\]

The level equation
\[
D(e_j)=t
\]
is
\[
X-Y-R_j=t
\]
for the corresponding graph anchors \(X,Y\). Therefore
\[
X_i-Y_i=t+R_{2i},
\tag{4}
\]
\[
X_{i+1}-Y_i=t+R_{2i+1}.
\tag{5}
\]

---

## 2. The normalized code is a deterministic image of the witness score word

From (1) and (4),
\[
\boxed{
z=t-X_0+Y_0=-R_0.
}
\tag{6}
\]

The left-shore increment is
\[
H_i:=X_{i+1}-X_i.
\]
Subtracting (4) from (5),
\[
\boxed{
H_i=R_{2i+1}-R_{2i}.
}
\tag{7}
\]

Hence
\[
\boxed{
h_i
=
\sum_{j=0}^{i-1}(R_{2j+1}-R_{2j}).
}
\tag{8}
\]

For the right shore,
\[
G_i:=Y_i-Y_{i-1}.
\]
Use
\[
X_i-Y_{i-1}=t+R_{2i-1}
\]
and (4):
\[
\boxed{
G_i=R_{2i-1}-R_{2i}.
}
\tag{9}
\]

Therefore
\[
\boxed{
g_i
=
\sum_{j=1}^{i}(R_{2j-1}-R_{2j}).
}
\tag{10}
\]

Equations (6), (8), (10) prove the exact factorization
\[
\boxed{
(R_0,\ldots,R_{2k-1})
\Longrightarrow
(z;h_1,\ldots,h_{k-1};g_1,\ldots,g_{k-1}).
}
\tag{11}
\]

No anchor root seed is required.

Equivalently, the represented cycle marks themselves are
\[
c_i=t-X_i+Y_i=-R_{2i},
\tag{12}
\]
\[
c_i-H_i=-R_{2i+1},
\tag{13}
\]
so the literal code is visibly a quotient of the true witness-score word.

Different witness streams may map to the same normalized code; that only
helps an upper bound:
\[
\#\{\text{codes}\}
\le
\#\{\text{admissible witness streams}\}.
\tag{14}
\]

---

## 3. The hole-derivative identity is also witness-only

The genuine missing corner is
\[
\eta_i=c_i-H_i-G_i.
\]
Using (7), (9), (12),
\[
\boxed{
\eta_i
=
R_{2i}-R_{2i-1}-R_{2i+1}.
}
\tag{15}
\]

Thus
\[
\delta_i:=\eta_i-\eta_{i+1}
\]
equals
\[
\boxed{
\delta_i
=
R_{2i}-R_{2i-1}-R_{2i+2}+R_{2i+3}.
}
\tag{16}
\]

This agrees identically with the previously proved transport
\[
\delta_i=H_{i+1}-G_i.
\]

So the broad/compressed hole-derivative dichotomy is itself a statement
about the same physical witness-score stream.

---

## 4. Exact degree-\((1,2,3)\) moments give a cubic Vinogradov system

Suppose a post-extraction modulus is large enough to exactify the genuine
degree-one and degree-two witness congruences.

Together with the always-exact cubic closure, the actual witness roots obey
\[
\sum_{j=0}^{2k-1}(-1)^j(u_j^r-v_j^r)=0
\qquad(r=1,2,3).
\tag{17}
\]

Move positive-sign variables to one side and negative-sign variables to the
other. Each side contains exactly \(2k\) actual roots. Therefore the number
of ordered witness streams is the cubic Vinogradov moment
\[
J_{2k,3}(A)
=
\int_{\mathbb T^3}
\left|
\sum_{a\in A}
e(\alpha_1a+\alpha_2a^2+\alpha_3a^3)
\right|^{4k}
d\alpha.
\tag{18}
\]

The repository's cubic moment-curve restriction gives the critical
twelfth-moment estimate
\[
\int_{\mathbb T^3}|F(\alpha)|^{12}\,d\alpha
\ll
M^{o(1)}n^6.
\tag{19}
\]

Since \(|F|\le n\), for every fixed \(k\ge3\),
\[
\boxed{
J_{2k,3}(A)
\ll
M^{o(1)}n^{4k-6}.
}
\tag{20}
\]

By (11)--(14),
\[
\boxed{
\mathcal I_{k}^{\rm exact\ witness}(U)
\ll
M^{o(1)}n^{4k-6}.
}
\tag{21}
\]

This is the corrected code bound.

---

## 5. Exact target threshold

The required code budget is
\[
\mathcal I_k(U)
\ll
M^{o(1)}
n^3(U/n)^{2k-2}.
\tag{22}
\]

Write
\[
d:=U/n.
\]
The exact-moment sector is target-scale whenever
\[
n^{4k-6}
\le
n^3d^{2k-2},
\]
that is
\[
\boxed{
d
\ge
n^{(4k-9)/(2k-2)}.
}
\tag{23}
\]

Equivalently,
\[
\boxed{
U
\ge
n^{\,1+(4k-9)/(2k-2)}.
}
\tag{24}
\]

### First long case: \(C_6\), \(k=3\)

Equation (23) becomes
\[
d\ge n^{3/4},
\]
or
\[
\boxed{
U\ge n^{7/4+o(1)}.
}
\tag{25}
\]

Therefore:

> **Exact-moment \(C_6\) terminal.**  
> On every private \(C_6\) hard dyad with
> \[
> U\ge n^{7/4+o(1)},
> \]
> once the true degree-one and degree-two witness moments have been
> exactified, the normalized code budget is paid by the cubic moment-curve
> theorem.

At the top critical scale \(U\asymp n^2\),
\[
n^{4k-6}=n^6
\]
for \(k=3\), while the target is
\[
n^3(n^2/n)^4=n^7.
\]
So the terminal has a full spare factor \(n\).

### Longer fixed necklaces

For \(k=4\),
\[
\frac{4k-9}{2k-2}
=
\frac76>1.
\]
For every \(k\ge4\), the exponent in (23) is \(>1\).

In the standard nonzero cubic-difference hard range
\[
U\le M^{o(1)}n^2,
\]
generic exact moments alone therefore do not pay the target for \(k\ge4\).

So the correction closes a real \(C_6\) sector but does **not** trivialize
the general long branch.

---

## 6. Relation to the large-word extraction

The post-extraction large finite-group theorem is useful exactly as follows.

If the retained cycle entropy allows a modulus \(q\) large enough that the
actual integer widths of
\[
\sum(-1)^j(u_j-v_j)
\]
and
\[
\sum(-1)^j(u_j^2-v_j^2)
\]
are smaller than \(q\), then the selected zero residue word becomes the exact
system (17).

The \(q^2\) selection price must still be paid before using (21).

Nothing in this checkpoint makes a small-\(q\) congruence exact for free.

---

## 7. What remains after the correction

The unresolved long branch can now be split more sharply:

1. **compressed exact hole derivative:** paid by
   \[
   \mathcal I_{k,\mathcal D}^{\rm priv}(U)
   \ll
   M^{o(1)}|\mathcal D|^k n^{k+2};
   \]
2. **exact-moment \(C_6\), \(U\ge n^{7/4+o(1)}\):** paid by (21);
3. **remaining broad-derivative / nonexact or \(k\ge4\) branch:** still
   requires the full missing-corner, high-book, translated-roster or
   variable-horizontal geometry.

The witness-score factorization (11) should be retained in every successor:
the normalized code positions are not independent variables once the true
endpoint-private witness stream is known.

No scalar-eighth closure is claimed.
