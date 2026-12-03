# C07 checkpoint 13 — boundary-retained Young transfers synthesized walk delocalization to the relative word label

Status: PROVED edge-uniform common-boundary convolution theorem.
Issue: #28. Branch: research/c07-external-theorems.

C02's center-synthesis theorem gives the actual positive two-port walk measure
mu_{a,b}(Z,Q) after the center has already been summed, while retaining the ordered
physical boundary pair (a,b) and the genuine walk labels
(Z,Q) in F_p x F_p^*.

It proves
C_syn := sum_{a,b,Z,Q} mu_{a,b}(Z,Q)^2 << M^{o(1)} K_t P,                 (1)
where
P = sum_{a,b,Z,Q} mu_{a,b}(Z,Q).

On the edge-uniform branch,
K_t/P <= n^{-2+epsilon+o(1)},
so
C_syn <= n^{-2+epsilon+o(1)} P^2.                                      (2)

The remaining C02/C08 placement question is exactly to pass from (Z,Q) to the
relative word label
(H,nu) = (Z-Z', Q Q'^{-1})
while requiring the two walks to have the same ordered boundary pair.

This costs nothing beyond ordinary Young's inequality on the finite group
G = F_p x F_p^*.

Define, for each boundary pair beta=(a,b),
rho_beta(H,nu)
=
sum_{Z,Q} mu_beta(Z,Q) mu_beta(Z-H,Q nu^{-1}).                           (3)

Then
boxed:
sum_{beta,H,nu} rho_beta(H,nu)^2 <= P^2 C_syn.                           (4)

Consequently, on the edge-uniform branch,
boxed:
sum_{a,b,H,nu} rho_{a,b}(H,nu)^2
<= n^{-2+epsilon+o(1)} P^4.                                             (5)

Since p=n^{2+o(1)}, this is precisely a genuine p^{-1+o(1)} collision saving
at the relative C08 word-label level after center synthesis and with the common
boundary retained.

No voltage projector, character normalization, or center direct-sum map is
introduced in this proof.

## 1. Group convention

Let G = F_p x F_p^* with group law
(Z,Q)(Z',Q') = (Z+Z', QQ').

For a function f on G, put
f_tilde(Z,Q)=f(-Z,Q^{-1}).

Then the relative-label distribution (3) is exactly
rho_beta = mu_beta * mu_beta_tilde.                                     (6)

Thus the C08 word variables are not a new coordinate system; they are the
ordinary group difference of the two genuine walk labels.

## 2. Young on one ordered boundary pair

For one fixed beta=(a,b), Young's inequality gives
||rho_beta||_2
=
||mu_beta * mu_beta_tilde||_2
<=
||mu_beta||_1 ||mu_beta_tilde||_2
=
P_beta ||mu_beta||_2,                                                    (7)
where
P_beta=sum_{Z,Q} mu_beta(Z,Q).

Squaring,
boxed:
sum_{H,nu} rho_beta(H,nu)^2
<=
P_beta^2 sum_{Z,Q} mu_beta(Z,Q)^2.                                      (8)

This is a purely positive finite-group inequality. It remains valid for the
physical reciprocal-row weights with no flattening.

## 3. Sum the boundaries without forgetting them

Now sum (8) over all ordered physical boundary pairs:
sum_{beta,H,nu} rho_beta(H,nu)^2
<=
sum_beta P_beta^2 ||mu_beta||_2^2.

Since P_beta <= sum_{beta'} P_{beta'} = P,
sum_{beta,H,nu} rho_beta(H,nu)^2
<=
P^2 sum_beta ||mu_beta||_2^2
=
P^2 C_syn.
This proves (4).

The ordered boundary pair is never summed inside a walk-label cell before
Young is applied. Therefore no boundary-copy or center-copy operator is hidden.

## 4. Insert the edge-L2 delocalization

C02 proves
C_syn << M^{o(1)} K_t P.

Hence the unconditional boundary-retained relative collision upper is
boxed:
E_rel := sum_{a,b,H,nu} rho_{a,b}(H,nu)^2
<< M^{o(1)} K_t P^3.                                                     (9)

On the edge-uniform branch, C02's exact ratio estimate gives
K_t/P <= n^{-2+epsilon+o(1)}.                                           (10)

Substituting (10) into (9),
boxed:
E_rel <= n^{-2+epsilon+o(1)} P^4.                                       (11)

This is (5).

## 5. Fourier/Plancherel interpretation

Although no spectral transform is needed for the proof, (8) is exactly the
boundary-retained Plancherel statement.

Let
hat_mu_beta(xi,chi)
=
sum_{Z,Q} mu_beta(Z,Q) e_p(xi Z) chi(Q).

Then
hat_rho_beta = |hat_mu_beta|^2,
and normalized Plancherel gives
sum_{H,nu} rho_beta(H,nu)^2
=
1/[p(p-1)] sum_{xi,chi} |hat_mu_beta(xi,chi)|^4.                         (12)

Thus (4) is precisely a same-frequency fourth-moment bound with the one actual
additive frequency and one actual multiplicative character.

There is no second frequency copy.

## 6. Why this bypasses the projector-normalization objection

C08 correctly warns that one may not manufacture an extra p^{-1} by writing a
Fourier projector and then count the normalized average as a new saving.

The present theorem does not do that.

The p^{-1} scale in (11) comes from the already-proved physical collision
delocalization
C_syn/P^2 <= n^{-2+epsilon+o(1)},
which itself follows from the covariance edge-L2 statistic K_t.

Young merely transports that already-existing physical delocalization from
absolute walk labels (Z,Q) to the relative labels (H,nu).

If the synthesized walk measure were concentrated in one cell, (11) would
fail exactly because K_t would be large; that case is routed to the
edge-concentrated branch.

So no projector amplitude is double-counted.

## 7. Exact interface with the C08 word

C08's genuine common-boundary word pairs two walks with the same ordered
boundary and uses
H=Z-Z',
nu=Q Q'^{-1}.

That is exactly (3).

Therefore (9) is already in the correct C08 physical state space before any
Schatten factorization:
(a,b,H,nu).

The center has been forgotten legitimately by C02's edge-L2 theorem, and the
boundary has been retained through the convolution.

This closes the placement problem stated in
c02-edge-l2-center-synthesis-delocalization.md.

## 8. What remains for the edge-uniform branch

The analytic/placement part of the edge-uniform branch is now complete:

1. covariance edge L2 gives C_syn << K_t P;
2. edge-uniformity gives C_syn <= p^{-1+o(1)} P^2;
3. boundary-retained Young gives E_rel <= p^{-1+o(1)} P^4.

The only remaining step is a normalization comparison with the exact C08
scalar lower: verify that its positive common-boundary walk mass is the same
P, up to the already-recorded M^{o(1)} deterministic port/code multiplicity.

No additional harmonic-analysis theorem is required.

## 9. Edge-concentrated branch is unaffected

If
K_t > n^epsilon D_t^2/n^4,
the ratio (10) is unavailable. Then the synthesized walk measure may have heavy
cells, and the correct successor remains the genuine small-row phase/lift
branch.

Thus CP13 does not blur the intrinsic split:
- edge-uniform: relative word label is now physically p^{-1}-delocalized;
- edge-concentrated: attack actual heavy covariance edges.

No global STATUS.md or HANDOFF.md edit is made.
