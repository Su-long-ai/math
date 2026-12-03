# C01 checkpoint — exact switching dispersion loses exactly one power under modular score-lift aliasing

**Status: PROVED exact alias identity + sharp positive model. Scalar eighth remains OPEN at the signed cross-lift term.**

Fix one good first prime \(p\) and one exact nonzero scalar level \(t\).
Let \(E_{p,t}\) be the retained physical conditional edges with genuine
positive weights \(\lambda_e\), and put
\[
W=W_p(t)=\sum_e\lambda_e.
\]

For one edge \(e=(U,V)\), write its exact outer pair score
\[
C_{\mathbf Z}(e)=T(U)\in\mathbf Z.
\]

Define the exact score mass
\[
\nu(C)
=
\sum_{e:C_{\mathbf Z}(e)=C}\lambda_e.
\tag{1}
\]
A01 already proves
\[
\|\nu\|_1=W,
\qquad
\|\nu\|_\infty\le M^{o(1)}n^{-2}.
\tag{2}
\]

The exact switching-frequency autocorrelation is
\[
\rho(\tau)
=
\sum_C\nu(C)\nu(C+\tau).
\tag{3}
\]
Hence
\[
\sum_\tau\rho(\tau)=W^2,
\qquad
\sum_\tau\rho(\tau)^2
\le
M^{o(1)}n^{-2}W^3.
\tag{4}
\]

This checkpoint computes exactly what is lost when A01's finite-field
additive frequency sees only
\[
\tau\bmod p.
\]

## 1. Modular residue measure

Define
\[
\mu(r)
=
\sum_{C\equiv r\pmod p}\nu(C),
\qquad r\in\mathbf F_p.
\tag{5}
\]

Then
\[
\sum_r\mu(r)=W.
\tag{6}
\]

On the cleaned first-prime root core,
\[
\boxed{
\|\mu\|_\infty
\le
M^{o(1)}n^{-1}.
}
\tag{7}
\]

### Proof of (7)

Fix \(r\).

An outer physical pair
\[
U=(x,w)
\]
with
\[
T(U)\equiv r\pmod p
\]
is determined, up to the already-allowed subpower core multiplicity, by
choosing \(x\): injectivity of \(P(A_p)\bmod p\) determines \(w\).

Thus there are at most
\[
n^{1+o(1)}
\]
possible outer pairs \(U\).

Each \(U\) fixes the exact integer score
\[
C=T(U).
\]
The exact scalar level \(t\) then fixes the inner pair score
\[
T(V)=C-t.
\]
The positive cubic two-sum theorem gives only \(M^{o(1)}\) physical inner
pairs \(V\).

Every conditional atom has
\[
\lambda_e\le n^{-2}.
\]
Therefore
\[
\mu(r)
\le
M^{o(1)}n\cdot n^{-2}
=
M^{o(1)}n^{-1}.
\]

No row equidistribution is used.

## 2. Exact modular alias identity

Define the modular switching correlation
\[
R(d)
=
\sum_r\mu(r)\mu(r+d),
\qquad d\in\mathbf F_p.
\tag{8}
\]

Expanding (5),
\[
\boxed{
R(d)
=
\sum_{\tau\equiv d\pmod p}\rho(\tau).
}
\tag{9}
\]

Therefore
\[
\boxed{
\sum_dR(d)^2
=
\sum_{\substack{\tau,\tau'\\
\tau\equiv\tau'\pmod p}}
\rho(\tau)\rho(\tau').
}
\tag{10}
\]

Split the exact diagonal:
\[
\boxed{
\sum_dR(d)^2
=
\sum_\tau\rho(\tau)^2
+
\mathcal A_{\rm lift},
}
\tag{11}
\]
where
\[
\boxed{
\mathcal A_{\rm lift}
=
\sum_{\substack{\tau\ne\tau'\\
\tau\equiv\tau'\pmod p}}
\rho(\tau)\rho(\tau')
}
\tag{12}
\]
is the **pure score-lift alias energy**.

Thus every loss between exact switching-frequency dispersion and modular
A01 dispersion is located in one explicit off-diagonal exact-lift term.

## 3. Best positive modular bound: one power weaker

From (7),
\[
R(d)
\le
\|\mu\|_\infty\|\mu\|_1
\le
M^{o(1)}n^{-1}W.
\tag{13}
\]

Also
\[
\sum_dR(d)=W^2.
\tag{14}
\]

Hence
\[
\boxed{
\sum_dR(d)^2
\le
M^{o(1)}n^{-1}W^3.
}
\tag{15}
\]

Compare (15) with the exact-frequency theorem (4):
\[
\boxed{
\text{exact }\tau:\ n^{-2}W^3,
\qquad
\tau\bmod p:\ n^{-1}W^3.
}
\tag{16}
\]

So modular score-lift aliasing costs **exactly one power of \(n\)** at the
current positive-information level.

This is the same missing power repeatedly seen in the affine-offset /
cross-row synthesis ledger.

## 4. Fourier interpretation

Let
\[
\widehat\nu(\theta)
=
\sum_C\nu(C)e(\theta C).
\]

A01's exact positive theorem is
\[
\int_0^1|\widehat\nu(\theta)|^4\,d\theta
=
\sum_\tau\rho(\tau)^2
\ll
M^{o(1)}n^{-2}W^3.
\tag{17}
\]

The modular measure has Fourier transform
\[
\widehat\mu(\gamma)
=
\sum_{r\in\mathbf F_p}
\mu(r)e_p(\gamma r)
=
\widehat\nu(\gamma/p).
\tag{18}
\]

Finite-field Parseval gives
\[
\boxed{
\frac1p\sum_{\gamma\in\mathbf F_p}
|\widehat\nu(\gamma/p)|^4
=
\sum_dR(d)^2.
}
\tag{19}
\]

Thus the remaining loss is exactly the possible concentration of the
continuous exact-score Fourier transform on the \(p\) rational sample
frequencies
\[
\theta=\gamma/p.
\]

Equation (19) is not controlled at target scale by the integral fourth
moment (17) alone.

## 5. Sharp abstract lift-grid model

The one-power gap in (16) is sharp for the information used above.

Take
\[
p>2n
\]
and exact score locations
\[
C_{r,k}=r+pk,
\qquad
1\le r,k\le n.
\]
Put equal masses
\[
\nu(C_{r,k})=n^{-2}.
\]

Then
\[
\|\nu\|_1=1,
\qquad
\|\nu\|_\infty=n^{-2}.
\]

Exact differences are parametrized by
\[
(\Delta r,\Delta k),
\]
and a direct calculation gives
\[
\sum_\tau\rho(\tau)^2
\asymp n^{-2}.
\tag{20}
\]

Modulo \(p\), all \(\Delta k\)-differences alias:
\[
R(d)
\asymp n^{-1}
\]
for \(O(n)\) residue differences \(d\). Hence
\[
\boxed{
\sum_dR(d)^2
\asymp n^{-1}.
}
\tag{21}
\]

So the factor \(n\) between (20) and (21) cannot be recovered from:

- exact-score atom size;
- exact switching-frequency \(L^2\);
- modular pair-score injectivity;
- or positivity alone.

The model is an information-theoretic control, not claimed to be a
physical cubic extremizer.

## 6. Exact lift coordinate

Choose the representative
\[
\bar C\in\{0,\ldots,p-1\}
\]
of \(C\bmod p\) and define the genuine integer score lift
\[
\boxed{
\ell(C)
=
\frac{C-\bar C}{p}\in\mathbf Z.
}
\tag{22}
\]

Then every exact switching frequency has the form
\[
\tau
=
\bar d
+
p\,L,
\tag{23}
\]
where
\[
L
=
\ell(C+\tau)-\ell(C)
+
\kappa(C,\tau)
\]
and \(\kappa\in\{-1,0,1\}\) is the deterministic residue-carry correction.

Thus \(\mathcal A_{\rm lift}\) is precisely the collision energy obtained
after forgetting the vertex-attached integer coordinate \(\ell(C)\).

The coordinate \(\ell(C)\) is physical and pre-existing; however direct
summing it is not automatically free.  A legitimate successor must retain
it through an existing Fourier/Hilbert operation before the modular
collapse, or use another physical phase that disperses different lift
differences.

## 7. Interface with the live nonprincipal block

For nonprincipal \(\chi\), write the exact-shift signed pieces
\[
C_\tau(\chi).
\]
The modular A01 block groups them as
\[
\boxed{
C_d^{\rm mod}(\chi)
=
\sum_{\tau\equiv d\pmod p}C_\tau(\chi).
}
\tag{24}
\]

The fixed-exact-shift operator theorem controls each \(C_\tau(\chi)\)
separately, while the positive measure obeys
\[
|C_\tau(\chi)|\le\rho(\tau).
\]

The live cross-row/affine-offset problem is therefore exactly the signed
analogue of (12):
\[
\boxed{
\sum_d
\sum_{\substack{\tau\ne\tau'\\
\tau\equiv\tau'\pmod p}}
C_\tau(\chi)\overline{C_{\tau'}(\chi)}.
}
\tag{25}
\]

This is a **cross-lift interference term**.  Another fixed-\(\tau\) fibre
theorem cannot affect it.

## 8. Correct successor

A target-scale proof now needs one of:

1. an existing physical Fourier coordinate in the exact score lift
   \(\ell(C)\) which remains legal through the nonprincipal character
   operator;
2. a row/cofactor phase theorem that makes distinct exact lifts
   orthogonal or nearly orthogonal inside one modular switching residue;
3. a physical inverse showing that a lift-grid configuration such as
   Section 5 forces an already-paid algebraic degeneracy.

This is a stricter target than “sum the fixed-\(\tau\) bounds better”:
the exact off-diagonal object is (25).

No global STATUS.md or HANDOFF edit is made.
